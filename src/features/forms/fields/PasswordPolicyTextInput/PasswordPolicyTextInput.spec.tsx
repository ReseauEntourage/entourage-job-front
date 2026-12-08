jest.mock('@/src/api');

import '@testing-library/jest-dom';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { AxiosResponse } from 'axios';
// eslint-disable-next-line import-x/no-named-as-default
import expect from 'expect';
import React, { createRef } from 'react';
import { PasswordPolicy } from '@/src/api/types';
import {
  FormWithValidation,
  FormWithValidationRef,
} from '@/src/features/forms/FormWithValidation';
import { formResetPassword } from '@/src/features/forms/schemas/formResetPassword';
import {
  BREACHED_PASSWORD_MESSAGE,
  resetPasswordPolicyCache,
} from '@/src/features/password-policy';
import { getMockedApi } from '@/src/store/testUtils/mockApi';

const mockedApi = getMockedApi();

const POLICY: PasswordPolicy = {
  minLength: 12,
  maxLength: 128,
  requiredCharacterTypes: [],
  rejectsBreachedPasswords: true,
  examplePassphrase: 'ensemble, on ouvre des portes',
};

const renderForm = () => {
  const ref = createRef<FormWithValidationRef>();
  const onSubmit = jest.fn();
  render(
    <FormWithValidation
      innerRef={ref}
      formSchema={formResetPassword}
      onSubmit={onSubmit}
    />
  );
  const type = (id: string, value: string) =>
    fireEvent.change(screen.getByTestId(`form-reset-pwd-${id}`), {
      target: { value },
    });
  return { ref, onSubmit, type };
};

describe('PasswordPolicyTextInput', () => {
  beforeEach(() => {
    resetPasswordPolicyCache();
    jest.clearAllMocks();
  });

  describe('with the rule loaded', () => {
    beforeEach(() => {
      mockedApi.getAuthPasswordPolicy.mockResolvedValue({
        data: POLICY,
      } as AxiosResponse<PasswordPolicy>);
    });

    it('describes the field with the guide that follows the typing', async () => {
      const { type } = renderForm();
      await screen.findByText(/Au moins 12 caractères/);

      type('newPassword', 'mon chat');

      const input = screen.getByTestId('form-reset-pwd-newPassword');
      const guide = screen.getByText('Encore 4 caractères…');
      expect(input).toHaveAttribute('aria-describedby', guide.id);
    });

    [
      [
        'Abcdef1!xyz',
        'Votre mot de passe doit contenir au moins 12 caractères.',
      ],
      [
        '  Ensemble, on ouvre des Portes',
        "Cette phrase est l'exemple de l'aide : choisissez votre propre phrase.",
      ],
    ].forEach(([password, message]) => {
      it(`refuses ${password} before sending`, async () => {
        const { ref, onSubmit, type } = renderForm();
        await screen.findByText(/Au moins 12 caractères/);
        type('newPassword', password);
        type('confirmPassword', password);

        await act(async () => {
          await ref.current?.submit();
        });

        expect(onSubmit).not.toHaveBeenCalled();
        expect(screen.getByText(message)).toBeVisible();
        const alert = screen.getByRole('alert');
        expect(alert).toHaveTextContent(message);
        expect(alert.querySelector('svg')).not.toBeNull();
      });
    });

    it('accepts a passphrase of 12 characters or more', async () => {
      const { ref, onSubmit, type } = renderForm();
      await screen.findByText(/Au moins 12 caractères/);
      type('newPassword', 'mon chat aime le soleil');
      type('confirmPassword', 'mon chat aime le soleil');

      await act(async () => {
        await ref.current?.submit();
      });

      expect(onSubmit).toHaveBeenCalled();
    });

    it('shows a leaked password refused by the API in its own alert', async () => {
      const { ref } = renderForm();
      await screen.findByText(/Au moins 12 caractères/);

      act(() => {
        ref.current?.setFieldError('newPassword', BREACHED_PASSWORD_MESSAGE);
      });

      expect(screen.getByRole('alert')).toHaveTextContent(
        BREACHED_PASSWORD_MESSAGE
      );
      expect(screen.getByRole('alert')).toHaveTextContent(
        'Choisissez-en un autre, par exemple une phrase de plusieurs mots.'
      );
    });
  });

  it('blocks nothing in the front while the rule is unavailable', async () => {
    mockedApi.getAuthPasswordPolicy.mockRejectedValue(new Error('down'));
    const { ref, onSubmit, type } = renderForm();
    type('newPassword', 'court');
    type('confirmPassword', 'court');

    await act(async () => {
      await ref.current?.submit();
    });

    expect(onSubmit).toHaveBeenCalled();
    expect(
      screen.getByText(
        'Choisissez un mot de passe long, par exemple une phrase de plusieurs mots.'
      )
    ).toBeVisible();
  });
});

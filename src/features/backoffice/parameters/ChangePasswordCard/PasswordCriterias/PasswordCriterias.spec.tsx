jest.mock('@/src/api');

import '@testing-library/jest-dom';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { AxiosResponse } from 'axios';
// eslint-disable-next-line import-x/no-named-as-default
import expect from 'expect';
import React from 'react';
import { PasswordPolicy } from '@/src/api/types';
import { resetPasswordPolicyCache } from '@/src/features/password-policy';
import { getMockedApi } from '@/src/store/testUtils/mockApi';
import {
  GENERIC_PASSWORD_GUIDE,
  PasswordCriterias,
  PasswordMeter,
} from './PasswordCriterias';

const mockedApi = getMockedApi();

const POLICY: PasswordPolicy = {
  minLength: 12,
  maxLength: 128,
  requiredCharacterTypes: [],
  rejectsBreachedPasswords: true,
  examplePassphrase: 'ensemble, on ouvre des portes',
};

describe('PasswordCriterias', () => {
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

    it('announces the rule before typing', async () => {
      render(<PasswordCriterias value="" />);
      expect(
        await screen.findByText(
          "Au moins 12 caractères, sans majuscule ni chiffre obligatoires : une phrase de quelques mots, c'est parfait."
        )
      ).toBeVisible();
    });

    it('counts the remaining characters without announcing each keystroke', async () => {
      const { container } = render(<PasswordCriterias value="mon chat" />);
      expect(await screen.findByText('Encore 4 caractères…')).toBeVisible();
      expect(container.querySelector('[aria-live]')).toBeEmptyDOMElement();
    });

    it('announces only that the length is reached, with no visible message', async () => {
      const { container } = render(
        <PasswordCriterias value="mon chat aime le soleil" />
      );
      await screen.findByText('Conseils pour un bon mot de passe');
      expect(container.querySelector('[aria-live]')).toHaveTextContent(
        'Longueur suffisante : 12 caractères atteints.'
      );
      expect(container.querySelectorAll('[aria-live]')).toHaveLength(1);
    });

    it('warns above the maximum length', async () => {
      render(<PasswordCriterias value={'a'.repeat(130)} />);
      expect(
        await screen.findByText('Trop long : 130 caractères, 128 au maximum.')
      ).toBeVisible();
    });

    it('folds out the advice with the example passphrase', async () => {
      render(<PasswordCriterias value="" />);
      const toggle = await screen.findByRole('button', {
        name: 'Conseils pour un bon mot de passe',
      });
      expect(toggle).toHaveAttribute('aria-expanded', 'false');

      fireEvent.click(toggle);

      expect(toggle).toHaveAttribute('aria-expanded', 'true');
      expect(toggle).toHaveTextContent('Masquer les conseils');
      expect(screen.getAllByRole('listitem')).toHaveLength(3);
      expect(
        screen.getByText(
          'Utilisez, par exemple, une phrase facile à retenir comme : "ensemble, on ouvre des portes"'
        )
      ).toBeVisible();
    });

    it('draws the progress line', async () => {
      const { container } = render(<PasswordMeter value="abcdef" />);
      await waitFor(() =>
        expect(container.firstChild?.firstChild).toHaveStyle({ width: '50%' })
      );
    });
  });

  describe('with the rule unavailable', () => {
    beforeEach(() => {
      mockedApi.getAuthPasswordPolicy.mockRejectedValue(new Error('down'));
    });

    it('shows the generic guide, no advice and no line', async () => {
      const { container } = render(
        <>
          <PasswordMeter value="abc" />
          <PasswordCriterias value="abc" />
        </>
      );
      expect(screen.getByText(GENERIC_PASSWORD_GUIDE)).toBeVisible();
      await new Promise((resolve) => setTimeout(resolve, 0));
      expect(screen.queryByRole('button')).not.toBeInTheDocument();
      expect(container.querySelectorAll('[aria-hidden="true"]')).toHaveLength(
        0
      );
    });
  });
});

import { fireEvent, renderHook, screen, waitFor } from '@testing-library/react';
import React from 'react';
import '@testing-library/jest-dom';
// eslint-disable-next-line import-x/no-named-as-default, import-x/order
import expect from 'expect';
import { User } from '@/src/api/types';
import { UserRoles } from '@/src/constants/users';
import { openModal } from '@/src/features/modals/Modal';
import { ModalContext } from '@/src/features/modals/Modal/ModalContext';
import { useAuthenticatedUser } from '@/src/hooks/authentication/useAuthenticatedUser';
import { useCurrentUserProfile } from '@/src/hooks/current-user/useCurrentUserProfile';
import { useUpdateProfile } from '@/src/hooks/useUpdateProfile';
import { useUpdateUser } from '@/src/hooks/useUpdateUser';
import { renderWithProviders } from '@/src/store/testUtils/renderWithProviders';
import { useOpenCorrespondingModal } from '../useOpenModal';

jest.mock('@/src/features/modals/Modal', () => ({
  ...jest.requireActual('@/src/features/modals/Modal'),
  openModal: jest.fn(),
}));
jest.mock('@/src/hooks/authentication/useAuthenticatedUser', () => ({
  useAuthenticatedUser: jest.fn(),
}));
jest.mock('@/src/hooks/current-user/useCurrentUserProfile', () => ({
  useCurrentUserProfile: jest.fn(),
}));
jest.mock('@/src/hooks/useUpdateProfile', () => ({
  useUpdateProfile: jest.fn(),
}));
jest.mock('@/src/hooks/useUpdateUser', () => ({ useUpdateUser: jest.fn() }));

const updateUser = jest.fn();
const updateUserProfile = jest.fn();

const user = {
  id: 'me',
  role: UserRoles.CANDIDATE,
  firstName: 'Jean',
  lastName: 'Dupont',
  phone: '+33612345678',
  email: 'jean@test.fr',
} as unknown as User;

beforeEach(() => {
  jest.clearAllMocks();
  Element.prototype.scrollTo = jest.fn();
  (useAuthenticatedUser as jest.Mock).mockReturnValue(user);
  (useCurrentUserProfile as jest.Mock).mockReturnValue({
    department: 'Paris (75)',
  });
  (useUpdateUser as jest.Mock).mockReturnValue({
    updateUser,
    closeModal: false,
  });
  (useUpdateProfile as jest.Mock).mockReturnValue({
    updateUserProfile,
    closeModal: false,
  });
});

const renderModal = () => {
  const { result } = renderHook(() => useOpenCorrespondingModal(user));
  result.current.openCorrespondingModal();
  const modal = (openModal as jest.Mock).mock
    .calls[0][0] as React.ReactElement<{
    defaultValues: Record<string, unknown>;
  }>;
  expect(modal.props.defaultValues).not.toHaveProperty('oldEmail');
  expect(modal.props.defaultValues).not.toHaveProperty('newEmail0');
  expect(modal.props.defaultValues).not.toHaveProperty('newEmail1');
  renderWithProviders(
    <ModalContext.Provider value={{ onClose: jest.fn() }}>
      {modal}
    </ModalContext.Provider>
  );
};

const fill = (field: string, value: string) => {
  fireEvent.change(screen.getByTestId(`form-personal-data-${field}`), {
    target: { value },
  });
};

const submit = () => {
  fireEvent.click(screen.getByRole('button', { name: 'Sauvegarder' }));
};

describe('ModalEditUserInformation with untouched email fields', () => {
  it('shows a validation error when only the old email is filled', async () => {
    renderModal();
    fill('oldEmail', 'jean@test.fr');
    submit();

    expect(
      await screen.findByText('Les deux adresses email ne sont pas indentiques')
    ).toBeInTheDocument();
    expect(updateUser).not.toHaveBeenCalled();
    expect(updateUserProfile).not.toHaveBeenCalled();
  });

  it('shows a validation error when only the new email is filled', async () => {
    renderModal();
    fill('newEmail0', 'new@test.fr');
    submit();

    expect(
      await screen.findByText("L'ancienne adresse email n'est pas valide")
    ).toBeInTheDocument();
    expect(updateUser).not.toHaveBeenCalled();
    expect(updateUserProfile).not.toHaveBeenCalled();
  });

  it('saves the profile when no email field is filled', async () => {
    renderModal();
    submit();

    await waitFor(() => expect(updateUser).toHaveBeenCalledWith({}));
    expect(updateUserProfile).toHaveBeenCalledWith({});
  });

  it('saves a validated new email', async () => {
    renderModal();
    fill('oldEmail', 'JEAN@test.fr');
    fill('newEmail0', 'New@test.fr');
    fill('newEmail1', 'New@test.fr');
    submit();

    await waitFor(() =>
      expect(updateUser).toHaveBeenCalledWith({ email: 'new@test.fr' })
    );
  });
});

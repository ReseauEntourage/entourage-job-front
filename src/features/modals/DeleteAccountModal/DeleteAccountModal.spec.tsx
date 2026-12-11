import '@testing-library/jest-dom';
import { act, fireEvent, screen } from '@testing-library/react';
// eslint-disable-next-line import-x/no-named-as-default
import expect from 'expect';
import React from 'react';
import { Api } from '@/src/api';
import { openModal } from '@/src/features/modals/Modal';
import { renderWithProviders } from '@/src/store/testUtils/renderWithProviders';
import { selectNotifications } from '@/src/use-cases/notifications';
import { DeleteAccountModal } from './DeleteAccountModal';

jest.mock('@/src/api');
jest.mock('@/src/features/modals/Modal', () => ({ openModal: jest.fn() }));
jest.mock('../Modal/ModalGeneric/ModalConfirm', () => ({
  ModalConfirm: ({ onConfirm }: { onConfirm: () => Promise<void> }) => (
    <button onClick={onConfirm}>confirm</button>
  ),
}));

const confirm = async () => {
  await act(async () => {
    fireEvent.click(screen.getByText('confirm'));
  });
};

describe('DeleteAccountModal', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    jest.spyOn(console, 'error').mockImplementation(() => {});
  });

  it('explains why a referent cannot delete its own account', async () => {
    (Api.deleteUser as jest.Mock).mockRejectedValue({
      isAxiosError: true,
      response: {
        status: 409,
        data: { error: 'REFERENT_ACCOUNT', assignments: ['Lyon — coach'] },
      },
    });
    const { store } = renderWithProviders(<DeleteAccountModal />);

    await confirm();

    expect(Api.deleteUser).toHaveBeenCalledWith('me');
    expect((openModal as jest.Mock).mock.calls[0][0].props).toEqual({
      assignments: ['Lyon — coach'],
      action: 'deletion',
    });
    expect(selectNotifications(store.getState())).toEqual([]);
  });

  it('notifies any other failure', async () => {
    (Api.deleteUser as jest.Mock).mockRejectedValue(new Error('down'));
    const { store } = renderWithProviders(<DeleteAccountModal />);

    await confirm();

    expect(openModal).not.toHaveBeenCalled();
    expect(selectNotifications(store.getState())).toEqual([
      expect.objectContaining({
        type: 'danger',
        message:
          "Une erreur s'est produite lors de la suppression de votre compte",
      }),
    ]);
  });
});

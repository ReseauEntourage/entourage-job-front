import React from 'react';
import { useDispatch } from 'react-redux';
import { Api } from '@/src/api';
import { Text } from '@/src/components/ui';
import { ReferentAccountRefusedModal } from '@/src/features/backoffice/admin/referents/ReferentAccountRefusedModal';
import { getReferentAccountError } from '@/src/features/backoffice/admin/referents/referents.utils';
import { openModal } from '@/src/features/modals/Modal';
import { authenticationActions } from '@/src/use-cases/authentication';
import { ModalConfirm } from '../Modal/ModalGeneric/ModalConfirm';
import { StyledContainer } from './DeleteAccountModal.styles';

export function DeleteAccountModal() {
  const dispatch = useDispatch();
  const confirmDeletion = async () => {
    try {
      await Api.deleteUser('me');
    } catch (error) {
      // An admin still referent of some lines cannot delete its account
      const referentError = getReferentAccountError(error);
      if (referentError) {
        openModal(
          <ReferentAccountRefusedModal
            assignments={referentError.assignments}
            action="deletion"
          />
        );
        return;
      }
      throw error;
    }
    dispatch(authenticationActions.logoutRequested());
  };

  return (
    <ModalConfirm
      title="Supprimer mon compte"
      onConfirm={confirmDeletion}
      buttonText="Supprimer"
    >
      <StyledContainer>
        <Text weight="bold" size="large">
          Êtes-vous sur de vouloir supprimer votre compte Entourage Pro ?
        </Text>
        <Text size="large">
          Toutes vos données et vos message seront supprimés
        </Text>
      </StyledContainer>
    </ModalConfirm>
  );
}

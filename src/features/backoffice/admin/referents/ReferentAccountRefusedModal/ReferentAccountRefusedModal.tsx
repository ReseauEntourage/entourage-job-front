import React from 'react';
import { Button, Text } from '@/src/components/ui';
import { H4 } from '@/src/components/ui/Headings';
import { LucidIcon } from '@/src/components/ui/Icons/LucidIcon';
import { COLORS } from '@/src/constants/styles';
import { useModalContext } from '@/src/features/modals/Modal';
import { ModalGeneric } from '@/src/features/modals/Modal/ModalGeneric';
import {
  StyledAssignments,
  StyledRefusedContent,
  StyledRefusedFooter,
  StyledRefusedIcon,
  StyledRefusedTitle,
} from './ReferentAccountRefusedModal.styles';

interface ReferentAccountRefusedModalProps {
  // Name of the account; absent for one's own account
  name?: string;
  // « Lyon — coach »…, as returned by the API
  assignments: string[];
  action: 'deletion' | 'role';
}

const TITLES = {
  deletion: 'Suppression impossible',
  role: 'Changement de rôle impossible',
};

const RETRY = {
  deletion: 'puis recommencez la suppression',
  role: 'puis recommencez le changement de rôle',
};

/**
 * Refusal of the deletion or of the role change of an admin account that is
 * still the referent of some lines (409 REFERENT_ACCOUNT).
 */
export function ReferentAccountRefusedModal({
  name,
  assignments,
  action,
}: ReferentAccountRefusedModalProps) {
  const { onClose } = useModalContext();
  const count = assignments.length;
  return (
    <ModalGeneric
      align="left"
      noCloseIcon
      ariaLabel={TITLES[action]}
      footerLayout="end"
      footer={
        <StyledRefusedFooter>
          <Button variant="default" rounded onClick={() => onClose?.()}>
            Fermer
          </Button>
          <Button
            variant="primary"
            rounded
            href="/backoffice/admin/referents"
            onClick={() => onClose?.()}
          >
            Ouvrir la page Référents
          </Button>
        </StyledRefusedFooter>
      }
    >
      <StyledRefusedContent data-testid="referent-account-refused">
        <StyledRefusedTitle>
          <StyledRefusedIcon aria-hidden="true">
            <LucidIcon
              name="TriangleExclamationPoint"
              size={22}
              color={COLORS.darkOrange}
            />
          </StyledRefusedIcon>
          <H4 title={TITLES[action]} />
        </StyledRefusedTitle>
        <Text>
          {name ? `${name} est` : 'Vous êtes'} référent(e) de {count}{' '}
          {count > 1 ? 'lignes' : 'ligne'}. Réattribuez-
          {count > 1 ? 'les' : 'la'} à un autre compte admin dans la page
          Référents, {RETRY[action]}.
        </Text>
        <StyledAssignments>
          {assignments.map((assignment) => (
            <li key={assignment}>
              <Text weight="medium">{assignment}</Text>
            </li>
          ))}
        </StyledAssignments>
        <Text size="small" color="darkGray">
          Le même refus s&apos;applique au retrait du rôle Admin et à la
          suppression de son propre compte.
        </Text>
      </StyledRefusedContent>
    </ModalGeneric>
  );
}

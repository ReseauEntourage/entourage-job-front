import React, { useMemo, useState } from 'react';
import { PublicProfile } from '@/src/api/types';
import { Alert, Badge, BadgeVariant, Button, Text } from '@/src/components/ui';
import { AlertType } from '@/src/components/ui/Alert/Alert.types';
import { CardList, CardListItem } from '@/src/components/ui/CardList';
import { ProfileCard } from '@/src/components/ui/Cards/EntityCards/ProfileCard';
import { H2 } from '@/src/components/ui/Headings';
import { useIsDesktop } from '@/src/hooks/utils';
import {
  CHARTER_PATH,
  getSelectionCountLabel,
  getSendLabel,
} from './SupportCampaign.constants';
import {
  StyledSupportCampaignCount,
  StyledSupportCampaignFooter,
  StyledSupportCampaignNote,
  StyledSupportCampaignSection,
  StyledSupportCampaignSectionHeader,
  StyledSupportCampaignStepNumber,
  StyledSupportCampaignStepTitle,
  StyledSupportCampaignTextArea,
} from './SupportCampaign.styles';

export interface SupportCampaignSendFormProps {
  candidates: PublicProfile[];
  isOtherZones: boolean;
  defaultMessage: string;
  isSending: boolean;
  /** True when the last send reached nobody: the input is kept for a retry */
  hasFailed: boolean;
  onSend: (params: { candidateIds: string[]; content: string }) => void;
}

/**
 * Step 1: pick the candidates (directory cards with a checkbox). Step 2:
 * read, edit and send the pre-filled message, on the same page.
 */
export function SupportCampaignSendForm({
  candidates,
  isOtherZones,
  defaultMessage,
  isSending,
  hasFailed,
  onSend,
}: SupportCampaignSendFormProps) {
  const isDesktop = useIsDesktop();
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [content, setContent] = useState(defaultMessage);

  const allSelected =
    candidates.length > 0 && selectedIds.length === candidates.length;
  const canSend = selectedIds.length > 0 && content.trim().length > 0;

  const toggle = (id: string) =>
    setSelectedIds((current) =>
      current.includes(id)
        ? current.filter((selectedId) => selectedId !== id)
        : [...current, id]
    );

  const toggleAll = () =>
    setSelectedIds(allSelected ? [] : candidates.map(({ id }) => id));

  const cards = useMemo(
    () =>
      candidates.map((profile) => (
        <CardListItem key={profile.id} dataTestId={profile.id}>
          <ProfileCard
            userId={profile.id}
            firstName={profile.firstName}
            lastName={profile.lastName}
            role={profile.role}
            gender={profile.gender}
            department={profile.department}
            sectorOccupations={profile.sectorOccupations}
            job={profile.currentJob}
            isAvailable={!profile.unavailableAt}
            hasPicture={profile.hasPicture}
            currentJob={profile.currentJob}
            achievements={profile.achievements}
            selection={{
              selected: selectedIds.includes(profile.id),
              onToggle: () => toggle(profile.id),
            }}
          />
        </CardListItem>
      )),
    [candidates, selectedIds]
  );

  return (
    <>
      <StyledSupportCampaignSection className={isDesktop ? '' : 'mobile'}>
        <StyledSupportCampaignSectionHeader>
          <div>
            <StyledSupportCampaignStepTitle>
              <StyledSupportCampaignStepNumber aria-hidden="true">
                1
              </StyledSupportCampaignStepNumber>
              <H2 title="Choisissez à qui écrire" color="primaryBlue" />
            </StyledSupportCampaignStepTitle>
            <Text>
              {isOtherZones
                ? "Il n'y a pas de candidat disponible dans votre région pour le moment. Voici des personnes d'autres régions qui seraient heureuses de recevoir votre message."
                : 'Des candidats de votre région'}{' '}
              ·{' '}
              <StyledSupportCampaignCount>
                {getSelectionCountLabel(selectedIds.length, candidates.length)}
              </StyledSupportCampaignCount>
            </Text>
          </div>
          {candidates.length > 0 && (
            <Button variant="primary" rounded onClick={toggleAll}>
              {allSelected ? 'Tout désélectionner' : 'Tout sélectionner'}
            </Button>
          )}
        </StyledSupportCampaignSectionHeader>
        <CardList list={cards} dataTestId="support-campaign-candidates" />
      </StyledSupportCampaignSection>

      <StyledSupportCampaignSection className={isDesktop ? '' : 'mobile'}>
        <StyledSupportCampaignStepTitle>
          <StyledSupportCampaignStepNumber aria-hidden="true">
            2
          </StyledSupportCampaignStepNumber>
          <label htmlFor="support-campaign-message">
            <H2 title="Votre message" color="primaryBlue" />
          </label>
          <Badge variant={BadgeVariant.Orange} borderRadius="large">
            <Text size="small" weight="semibold">
              Modifiable
            </Text>
          </Badge>
        </StyledSupportCampaignStepTitle>
        <Text>
          Déjà rédigé pour vous. Ajoutez une touche personnelle si vous le
          souhaitez.
        </Text>
        <StyledSupportCampaignTextArea
          id="support-campaign-message"
          value={content}
          maxLength={12000}
          onChange={(event) => setContent(event.target.value)}
        />
        {hasFailed && (
          <Alert type={AlertType.Error} dataTestId="support-campaign-error">
            Le message n&apos;a pas pu être envoyé. Votre texte et votre
            sélection sont conservés, vous pouvez réessayer.
          </Alert>
        )}
        <StyledSupportCampaignFooter>
          <StyledSupportCampaignNote>
            « {'{prénom}'} » est remplacé par le prénom de chaque personne, qui
            reçoit le message dans une conversation rien qu&apos;avec vous. Vos
            échanges suivent la{' '}
            <a href={CHARTER_PATH} target="_blank" rel="noopener noreferrer">
              charte éthique d&apos;Entourage Pro
            </a>
            .
          </StyledSupportCampaignNote>
          <Button
            variant="primary"
            rounded
            disabled={!canSend || isSending}
            onClick={() => onSend({ candidateIds: selectedIds, content })}
            dataTestId="support-campaign-send"
          >
            {selectedIds.length === 0
              ? 'Choisissez au moins une personne'
              : hasFailed
                ? "Réessayer l'envoi"
                : getSendLabel(selectedIds.length)}
          </Button>
        </StyledSupportCampaignFooter>
      </StyledSupportCampaignSection>
    </>
  );
}

import React, { useState } from 'react';
import { PublicProfile } from '@/src/api/types';
import { LucidIcon, SimpleLink, Text } from '@/src/components/ui';
import { CardListItem } from '@/src/components/ui/CardList';
import { ProfileCard } from '@/src/components/ui/Cards/EntityCards/ProfileCard';
import { COLORS } from '@/src/constants/styles';
import { useIsDesktop } from '@/src/hooks/utils';
import {
  CHARTER_PATH,
  getSelectionCountLabel,
  getSendLabel,
} from './SupportCampaign.constants';
import {
  StyledSupportCampaignCount,
  StyledSupportCampaignEditableBadge,
  StyledSupportCampaignError,
  StyledSupportCampaignFooter,
  StyledSupportCampaignGrid,
  StyledSupportCampaignNote,
  StyledSupportCampaignPillButton,
  StyledSupportCampaignSection,
  StyledSupportCampaignSectionHeader,
  StyledSupportCampaignSendButton,
  StyledSupportCampaignStep,
  StyledSupportCampaignStepNumber,
  StyledSupportCampaignStepText,
  StyledSupportCampaignStepTitle,
  StyledSupportCampaignTextArea,
} from './SupportCampaign.styles';

export interface SupportCampaignSendFormProps {
  candidates: PublicProfile[];
  /** Candidates from other zones: the region is then not mentioned */
  isOtherZones: boolean;
  /** Name of the coach's region, when known */
  zoneLabel: string | null;
  defaultMessage: string;
  isSending: boolean;
  /** True when the last send reached nobody: the input is kept for a retry */
  hasFailed: boolean;
  onSend: (params: { candidateIds: string[]; content: string }) => void;
}

/**
 * Step 1: pick the candidates (directory cards that can be selected). Step 2:
 * read, edit and send the pre-filled message, on the same page.
 */
export function SupportCampaignSendForm({
  candidates,
  isOtherZones,
  zoneLabel,
  defaultMessage,
  isSending,
  hasFailed,
  onSend,
}: SupportCampaignSendFormProps) {
  const isDesktop = useIsDesktop();
  const deviceClass = isDesktop ? '' : 'mobile';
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

  const getSendButtonLabel = () => {
    if (selectedIds.length === 0) {
      return 'Choisissez au moins une personne';
    }
    return hasFailed ? "Réessayer l'envoi" : getSendLabel(selectedIds.length);
  };

  return (
    <>
      <StyledSupportCampaignSection className={deviceClass}>
        <StyledSupportCampaignSectionHeader>
          <StyledSupportCampaignStep>
            <StyledSupportCampaignStepTitle>
              <StyledSupportCampaignStepNumber aria-hidden="true">
                1
              </StyledSupportCampaignStepNumber>
              Choisissez à qui écrire
            </StyledSupportCampaignStepTitle>
            <StyledSupportCampaignStepText className={deviceClass}>
              {/* Only when every candidate is from the coach's region */}
              {!isOtherZones && zoneLabel && (
                <>
                  <LucidIcon name="MapPin" size={13} color={COLORS.black} />
                  {`Des candidats de votre région, ${zoneLabel}`} ·
                </>
              )}
              <StyledSupportCampaignCount>
                {getSelectionCountLabel(selectedIds.length, candidates.length)}
              </StyledSupportCampaignCount>
            </StyledSupportCampaignStepText>
          </StyledSupportCampaignStep>
          {candidates.length > 0 && (
            <StyledSupportCampaignPillButton type="button" onClick={toggleAll}>
              {allSelected ? 'Tout désélectionner' : 'Tout sélectionner'}
            </StyledSupportCampaignPillButton>
          )}
        </StyledSupportCampaignSectionHeader>
        <StyledSupportCampaignGrid data-testid="support-campaign-candidates">
          {candidates.map((profile) => (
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
          ))}
        </StyledSupportCampaignGrid>
      </StyledSupportCampaignSection>

      <StyledSupportCampaignSection className={deviceClass}>
        <StyledSupportCampaignStepTitle>
          <StyledSupportCampaignStepNumber aria-hidden="true">
            2
          </StyledSupportCampaignStepNumber>
          Votre message
          <StyledSupportCampaignEditableBadge>
            Modifiable
          </StyledSupportCampaignEditableBadge>
        </StyledSupportCampaignStepTitle>
        <StyledSupportCampaignStepText
          as="label"
          htmlFor="support-campaign-message"
          className={deviceClass}
        >
          Déjà rédigé pour vous. Ajoutez une touche personnelle si vous le
          souhaitez.
        </StyledSupportCampaignStepText>
        <StyledSupportCampaignTextArea
          id="support-campaign-message"
          aria-label="Votre message"
          value={content}
          maxLength={12000}
          onChange={(event) => setContent(event.target.value)}
        />
        {hasFailed && (
          <StyledSupportCampaignError
            role="alert"
            data-testid="support-campaign-error"
          >
            <LucidIcon
              name="CircleExclamationPoint"
              size={22}
              color={COLORS.orangeSocial}
            />
            <Text>
              Le message n&apos;a pas pu être envoyé. Votre texte et votre
              sélection sont conservés, vous pouvez réessayer.
            </Text>
          </StyledSupportCampaignError>
        )}
        <StyledSupportCampaignFooter>
          <StyledSupportCampaignNote>
            « {'{prénom}'} » est remplacé par le prénom de chaque personne, qui
            reçoit le message dans une conversation rien qu&apos;avec vous. Vos
            échanges suivent la{' '}
            <SimpleLink
              href={CHARTER_PATH}
              isExternal
              target="_blank"
              rel="noopener noreferrer"
            >
              charte éthique d&apos;Entourage Pro
            </SimpleLink>
            .
          </StyledSupportCampaignNote>
          <StyledSupportCampaignSendButton
            type="button"
            className={deviceClass}
            disabled={!canSend || isSending}
            onClick={() => onSend({ candidateIds: selectedIds, content })}
            data-testid="support-campaign-send"
          >
            {selectedIds.length > 0 && <LucidIcon name="Send" size={18} />}
            {getSendButtonLabel()}
          </StyledSupportCampaignSendButton>
        </StyledSupportCampaignFooter>
      </StyledSupportCampaignSection>
    </>
  );
}

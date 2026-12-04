import React, { useMemo } from 'react';
import { SupportCampaignRecipient } from '@/src/api/types';
import { LucidIcon, Text } from '@/src/components/ui';
import { ImgUserProfile } from '@/src/components/ui/Images/ImgProfile';
import { COLORS } from '@/src/constants/styles';
import { useIsDesktop } from '@/src/hooks/utils';
import { DASHBOARD_PATH, MESSAGING_PATH } from './SupportCampaign.constants';
import {
  StyledConfetti,
  StyledConfettiLayer,
  StyledConfirmationActions,
  StyledConfirmationCard,
  StyledConfirmationContainer,
  StyledConfirmationIcon,
  StyledConfirmationIconCircle,
  StyledConfirmationIconDot,
  StyledConfirmationPrimaryLink,
  StyledConfirmationCount,
  StyledConfirmationRecipient,
  StyledConfirmationRecipients,
  StyledConfirmationSecondaryLink,
  StyledConfirmationText,
} from './SupportCampaignConfirmation.styles';
import { SupportCampaignTitle } from './SupportCampaignTitle';

const CONFETTI_COLORS = [
  COLORS.primaryBlue,
  COLORS.darkTeal,
  COLORS.extraLightBrown,
  COLORS.lightOrange,
  COLORS.orangeSocial,
  COLORS.orangeLocal,
];
const CONFETTI_COUNT = 60;

/** Deterministic pseudo-random sequence: the same confetti on every render */
const buildConfetti = () => {
  let seed = 7;
  const random = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
  return Array.from({ length: CONFETTI_COUNT }, (_, index) => ({
    left: `${(random() * 100).toFixed(1)}%`,
    color: CONFETTI_COLORS[index % CONFETTI_COLORS.length],
    round: index % 3 === 1,
    dx: `${Math.round((random() - 0.5) * 220)}px`,
    rot: `${Math.round(360 + random() * 720)}deg`,
    duration: `${(3.2 + random() * 2.6).toFixed(2)}s`,
    delay: `${(random() * 2).toFixed(2)}s`,
  }));
};

export interface SupportCampaignConfirmationProps {
  coachFirstName: string;
  recipients: SupportCampaignRecipient[];
}

/**
 * Same confirmation for every coach, right after the send and whenever the
 * coach comes back to the page. Only the candidates who received the message
 * are cited. The confetti are skipped when the user prefers reduced motion.
 */
export function SupportCampaignConfirmation({
  coachFirstName,
  recipients,
}: SupportCampaignConfirmationProps) {
  const isDesktop = useIsDesktop();
  const confetti = useMemo(buildConfetti, []);
  const count = recipients.length;

  return (
    <StyledConfirmationContainer data-testid="support-campaign-confirmation">
      <StyledConfettiLayer aria-hidden="true">
        {confetti.map((item, index) => (
          <StyledConfetti
            key={index}
            $left={item.left}
            $color={item.color}
            $round={item.round}
            $duration={item.duration}
            $delay={item.delay}
            style={
              {
                '--dx': item.dx,
                '--rot': item.rot,
              } as React.CSSProperties
            }
          />
        ))}
      </StyledConfettiLayer>
      <StyledConfirmationCard className={isDesktop ? '' : 'mobile'}>
        <StyledConfirmationIcon aria-hidden="true">
          <StyledConfirmationIconDot />
          <StyledConfirmationIconCircle>
            <LucidIcon
              name="Check"
              size={52}
              color={COLORS.white}
              stroke="bold"
            />
          </StyledConfirmationIconCircle>
        </StyledConfirmationIcon>
        <SupportCampaignTitle
          firstLine={`Merci ${coachFirstName},`}
          secondLine="vos messages ont bien été envoyés"
          centered
        />
        <StyledConfirmationText>
          <StyledConfirmationCount>
            {count} {count > 1 ? 'candidats' : 'candidat'}
          </StyledConfirmationCount>{' '}
          {count > 1 ? 'ont' : 'a'} reçu vos encouragements.{' '}
          {count > 1 ? 'Ils pourront' : 'Il pourra'} vous répondre dans votre
          messagerie.
        </StyledConfirmationText>
        <StyledConfirmationRecipients aria-label="Candidats qui ont reçu votre message">
          {recipients.map(({ candidateId, firstName, hasPicture }) => (
            <StyledConfirmationRecipient key={candidateId}>
              <ImgUserProfile
                user={{ id: candidateId, firstName }}
                hasPicture={hasPicture}
                size={56}
              />
              <Text size="small" weight="bold" color="primaryBlue">
                {firstName}
              </Text>
            </StyledConfirmationRecipient>
          ))}
        </StyledConfirmationRecipients>
        <StyledConfirmationActions>
          <StyledConfirmationPrimaryLink href={MESSAGING_PATH}>
            <LucidIcon name="MessageCircle" size={18} color={COLORS.white} />
            Voir mes conversations
          </StyledConfirmationPrimaryLink>
          <StyledConfirmationSecondaryLink href={DASHBOARD_PATH}>
            Retour au tableau de bord
          </StyledConfirmationSecondaryLink>
        </StyledConfirmationActions>
      </StyledConfirmationCard>
    </StyledConfirmationContainer>
  );
}

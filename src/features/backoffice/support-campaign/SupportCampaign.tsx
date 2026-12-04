import { useRouter } from 'next/router';
import React, { useEffect, useRef, useState } from 'react';
import { isConflictError } from '@/src/api/axiosErrors';
import { LucidIcon } from '@/src/components/ui';
import { Spinner } from '@/src/components/ui/Spinner';
import { useAuthenticatedUser } from '@/src/hooks/authentication/useAuthenticatedUser';
import { useIsDesktop } from '@/src/hooks/utils';
import {
  useGetSupportCampaignQuery,
  useSendSupportCampaignMutation,
} from '@/src/use-cases/support-campaign';
import { DASHBOARD_PATH, getZoneLabel } from './SupportCampaign.constants';
import {
  StyledSupportCampaignBackground,
  StyledSupportCampaignBackLink,
  StyledSupportCampaignContainer,
  StyledSupportCampaignIntro,
  StyledSupportCampaignLead,
  StyledSupportCampaignLeadEmphasis,
} from './SupportCampaign.styles';
import { SupportCampaignConfirmation } from './SupportCampaignConfirmation';
import { SupportCampaignSendForm } from './SupportCampaignSendForm';
import { SupportCampaignTitle } from './SupportCampaignTitle';

/**
 * Send page of the year-end support message. What it shows is decided by the
 * API: the form for a coach who has not sent yet, the confirmation once sent,
 * and a redirection to the dashboard outside the campaign.
 */
/** Delay before reading the state again after a 409 (send in progress) */
const CONFLICT_RECHECK_DELAY_MS = 4000;

export function SupportCampaign() {
  const router = useRouter();
  const isDesktop = useIsDesktop();
  const { firstName, zone } = useAuthenticatedUser();
  const { data, isError, refetch } = useGetSupportCampaignQuery();
  const [sendSupportCampaign, { isLoading: isSending }] =
    useSendSupportCampaignMutation();
  const [hasFailed, setHasFailed] = useState(false);
  const recheckTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(recheckTimer.current), []);

  const shouldLeave = isError || data?.status === 'inactive';

  useEffect(() => {
    if (shouldLeave) {
      void router.replace(DASHBOARD_PATH);
    }
  }, [shouldLeave, router]);

  const handleSend = async (params: {
    candidateIds: string[];
    content: string;
  }) => {
    try {
      const result = await sendSupportCampaign(params).unwrap();
      // Nothing went out: the campaign is not used up, the coach can retry
      setHasFailed(result.sent.length === 0);
    } catch (error) {
      // The send may have gone through anyway (another tab, a 409, a lost
      // response): read the state again, the page shows the confirmation if so
      setHasFailed(true);
      void refetch();
      if (isConflictError(error)) {
        // Another send of this coach may still be running: read again once
        // it has had time to finish
        recheckTimer.current = setTimeout(
          () => void refetch(),
          CONFLICT_RECHECK_DELAY_MS
        );
      }
    }
  };

  const renderContent = () => {
    if (!data || shouldLeave) {
      return <Spinner />;
    }
    if (data.status === 'sent') {
      return (
        <SupportCampaignConfirmation
          coachFirstName={firstName}
          recipients={data.recipients}
        />
      );
    }
    return (
      <>
        <StyledSupportCampaignIntro>
          <StyledSupportCampaignBackLink href={DASHBOARD_PATH}>
            <LucidIcon name="ArrowLeft" size={16} />
            Retour au tableau de bord
          </StyledSupportCampaignBackLink>
          <SupportCampaignTitle
            firstLine="Cette fin d'année,"
            secondLine="envoyez un message de soutien"
          />
          <StyledSupportCampaignLead>
            La fin d&apos;année peut être une période difficile pour les
            personnes isolées et sans réseau professionnel.{' '}
            <StyledSupportCampaignLeadEmphasis>
              Votre soutien peut leur donner l&apos;élan pour la nouvelle année.
            </StyledSupportCampaignLeadEmphasis>
          </StyledSupportCampaignLead>
        </StyledSupportCampaignIntro>
        <SupportCampaignSendForm
          candidates={data.candidates}
          isOtherZones={data.isOtherZones}
          zoneLabel={getZoneLabel(zone)}
          defaultMessage={data.defaultMessage ?? ''}
          isSending={isSending}
          hasFailed={hasFailed}
          onSend={(params) => void handleSend(params)}
        />
      </>
    );
  };

  return (
    <StyledSupportCampaignBackground className={isDesktop ? '' : 'mobile'}>
      <StyledSupportCampaignContainer>
        {renderContent()}
      </StyledSupportCampaignContainer>
    </StyledSupportCampaignBackground>
  );
}

import { useRouter } from 'next/router';
import React, { useEffect, useState } from 'react';
import { Button, LucidIcon, Section, Text } from '@/src/components/ui';
import { H1 } from '@/src/components/ui/Headings';
import { Spinner } from '@/src/components/ui/Spinner';
import { useAuthenticatedUser } from '@/src/hooks/authentication/useAuthenticatedUser';
import {
  useGetSupportCampaignQuery,
  useSendSupportCampaignMutation,
} from '@/src/use-cases/support-campaign';
import { StyledBackofficeBackground } from '../Backoffice.styles';
import { DASHBOARD_PATH } from './SupportCampaign.constants';
import {
  StyledSupportCampaignContainer,
  StyledSupportCampaignIntro,
} from './SupportCampaign.styles';
import { SupportCampaignConfirmation } from './SupportCampaignConfirmation';
import { SupportCampaignSendForm } from './SupportCampaignSendForm';

/**
 * Send page of the year-end support message. What it shows is decided by the
 * API: the form for a targeted coach, the confirmation once sent, and a
 * redirection to the dashboard otherwise.
 */
export function SupportCampaign() {
  const router = useRouter();
  const { firstName } = useAuthenticatedUser();
  const { data, isError } = useGetSupportCampaignQuery();
  const [sendSupportCampaign, { isLoading: isSending }] =
    useSendSupportCampaignMutation();
  const [hasFailed, setHasFailed] = useState(false);

  const shouldLeave =
    isError || data?.status === 'inactive' || data?.status === 'not_targeted';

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
    } catch {
      setHasFailed(true);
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
          <Button
            variant="text"
            rounded
            href={DASHBOARD_PATH}
            prependIcon={<LucidIcon name="ArrowLeft" />}
          >
            Retour au tableau de bord
          </Button>
          <H1
            title="Cette fin d'année, envoyez un message de soutien"
            color="primaryBlue"
          />
          <Text size="large">
            La fin d&apos;année peut être une période difficile pour les
            personnes isolées et sans réseau professionnel.{' '}
            <strong>
              Votre soutien peut leur donner l&apos;élan pour la nouvelle année.
            </strong>
          </Text>
        </StyledSupportCampaignIntro>
        <SupportCampaignSendForm
          candidates={data.candidates}
          isOtherZones={data.isOtherZones}
          defaultMessage={data.defaultMessage ?? ''}
          isSending={isSending}
          hasFailed={hasFailed}
          onSend={(params) => void handleSend(params)}
        />
      </>
    );
  };

  return (
    <StyledBackofficeBackground>
      <Section className="custom-page">
        <StyledSupportCampaignContainer>
          {renderContent()}
        </StyledSupportCampaignContainer>
      </Section>
    </StyledBackofficeBackground>
  );
}

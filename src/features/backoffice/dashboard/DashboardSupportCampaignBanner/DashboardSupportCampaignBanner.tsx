import React from 'react';
import { Badge, BadgeVariant, Button, Text } from '@/src/components/ui';
import { SUPPORT_CAMPAIGN_PATH } from '@/src/features/backoffice/support-campaign/SupportCampaign.constants';
import { useGetSupportCampaignQuery } from '@/src/use-cases/support-campaign';
import {
  StyledSupportCampaignBanner,
  StyledSupportCampaignBannerAction,
  StyledSupportCampaignBannerLayout,
  StyledSupportCampaignBannerText,
} from './DashboardSupportCampaignBanner.styles';

/**
 * Invitation of the year-end support campaign, shown to targeted coaches who
 * have not sent their message yet (visibility is decided by the API).
 */
export const DashboardSupportCampaignBanner = () => {
  const { data } = useGetSupportCampaignQuery();

  if (data?.status !== 'available') {
    return null;
  }

  return (
    <StyledSupportCampaignBanner data-testid="dashboard-support-campaign-banner">
      <StyledSupportCampaignBannerLayout>
        <StyledSupportCampaignBannerText>
          <Badge variant={BadgeVariant.Primary} borderRadius="large">
            <Text size="small" color="white" weight="semibold">
              Message de soutien
            </Text>
          </Badge>
          <Text size="large" weight="semibold">
            Cette fin d&apos;année, un petit mot peut compter beaucoup
          </Text>
          <Text>
            Envoyez un message de soutien à des candidats près de chez vous. Un
            mot d&apos;encouragement redonne confiance et motivation !
          </Text>
        </StyledSupportCampaignBannerText>
        <StyledSupportCampaignBannerAction>
          <Button variant="primary" rounded href={SUPPORT_CAMPAIGN_PATH}>
            Envoyer un message
          </Button>
          <Text size="small" color="darkGray">
            Ça prend 2 minutes
          </Text>
        </StyledSupportCampaignBannerAction>
      </StyledSupportCampaignBannerLayout>
    </StyledSupportCampaignBanner>
  );
};

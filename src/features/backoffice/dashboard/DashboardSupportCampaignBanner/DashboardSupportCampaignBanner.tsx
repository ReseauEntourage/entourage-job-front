import React, { useState } from 'react';
import { LucidIcon, Text } from '@/src/components/ui';
import { COLORS } from '@/src/constants/styles';
import { SUPPORT_CAMPAIGN_PATH } from '@/src/features/backoffice/support-campaign/SupportCampaign.constants';
import { useIsDesktop } from '@/src/hooks/utils';
import { useGetSupportCampaignStatusQuery } from '@/src/use-cases/support-campaign';
import {
  StyledSupportCampaignBanner,
  StyledSupportCampaignBannerActions,
  StyledSupportCampaignBannerAvatar,
  StyledSupportCampaignBannerBubble,
  StyledSupportCampaignBannerClose,
  StyledSupportCampaignBannerDescription,
  StyledSupportCampaignBannerIllustration,
  StyledSupportCampaignBannerLayout,
  StyledSupportCampaignBannerLink,
  StyledSupportCampaignBannerTag,
  StyledSupportCampaignBannerText,
  StyledSupportCampaignBannerTitle,
} from './DashboardSupportCampaignBanner.styles';

/** Closing the banner hides it until the end of the browser session */
export const SUPPORT_CAMPAIGN_BANNER_DISMISSED_KEY =
  'support-campaign-banner-dismissed';

const readDismissed = () => {
  try {
    return (
      window.sessionStorage.getItem(SUPPORT_CAMPAIGN_BANNER_DISMISSED_KEY) ===
      'true'
    );
  } catch {
    return false;
  }
};

const writeDismissed = () => {
  try {
    window.sessionStorage.setItem(
      SUPPORT_CAMPAIGN_BANNER_DISMISSED_KEY,
      'true'
    );
  } catch {
    // Storage unavailable (private mode…): the banner is hidden for this view only
  }
};

const AVATARS = [
  { size: 84, left: 0, top: 34, color: COLORS.extraLightBrown },
  { size: 104, left: 70, top: 0, color: COLORS.blueShade1 },
  { size: 80, left: 158, top: 44, color: COLORS.lightOrange },
];

const AvatarSilhouette = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 100 100"
    preserveAspectRatio="xMidYMax meet"
  >
    <circle cx="50" cy="42" r="18" fill={COLORS.white} opacity="0.85" />
    <path
      d="M14 104c0-24 16-38 36-38s36 14 36 38z"
      fill={COLORS.white}
      opacity="0.85"
    />
  </svg>
);

/**
 * Invitation of the year-end support campaign, shown to coaches who have not
 * sent their message yet (visibility is decided by the API). The cross hides
 * it for the browser session only.
 */
export const DashboardSupportCampaignBanner = () => {
  const isDesktop = useIsDesktop();
  const { data } = useGetSupportCampaignStatusQuery();
  const [isDismissed, setIsDismissed] = useState(readDismissed);

  if (data?.status !== 'available' || isDismissed) {
    return null;
  }

  const handleDismiss = () => {
    writeDismissed();
    setIsDismissed(true);
  };

  return (
    <StyledSupportCampaignBanner
      aria-label="Campagne de soutien"
      className={isDesktop ? '' : 'mobile'}
      data-testid="dashboard-support-campaign-banner"
    >
      <StyledSupportCampaignBannerLayout>
        <StyledSupportCampaignBannerText>
          <StyledSupportCampaignBannerTag>
            <LucidIcon
              name="MessageCircleHeart"
              size={14}
              color={COLORS.white}
            />
            Message de soutien
          </StyledSupportCampaignBannerTag>
          <StyledSupportCampaignBannerTitle>
            Cette fin d&apos;année, un petit mot peut compter beaucoup
          </StyledSupportCampaignBannerTitle>
          <StyledSupportCampaignBannerDescription>
            Envoyez un message de soutien à des candidats près de chez vous.
            <br />
            Un mot d&apos;encouragement redonne confiance et motivation !
          </StyledSupportCampaignBannerDescription>
          <StyledSupportCampaignBannerActions>
            <StyledSupportCampaignBannerLink href={SUPPORT_CAMPAIGN_PATH}>
              Envoyer un message
              <LucidIcon name="ArrowRight" size={16} color={COLORS.darkBlue} />
            </StyledSupportCampaignBannerLink>
            <Text size="small" color="white">
              Ça prend 2 minutes
            </Text>
          </StyledSupportCampaignBannerActions>
        </StyledSupportCampaignBannerText>
        <StyledSupportCampaignBannerIllustration aria-hidden="true">
          {AVATARS.map(({ size, left, top, color }) => (
            <StyledSupportCampaignBannerAvatar
              key={`${left}-${top}`}
              $size={size}
              $left={left}
              $top={top}
              $color={color}
            >
              <AvatarSilhouette />
            </StyledSupportCampaignBannerAvatar>
          ))}
          <StyledSupportCampaignBannerBubble>
            <LucidIcon name="Heart" size={12} color={COLORS.orangeSocial} />
            Merci !
          </StyledSupportCampaignBannerBubble>
        </StyledSupportCampaignBannerIllustration>
      </StyledSupportCampaignBannerLayout>
      <StyledSupportCampaignBannerClose
        variant="text"
        size="small"
        color={COLORS.white}
        ariaLabel="Masquer ce message"
        icon={<LucidIcon name="X" color={COLORS.white} />}
        onClick={handleDismiss}
      />
    </StyledSupportCampaignBanner>
  );
};

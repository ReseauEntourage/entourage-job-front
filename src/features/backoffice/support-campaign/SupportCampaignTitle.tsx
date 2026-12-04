import React from 'react';
import { COLORS } from '@/src/constants/styles';
import { useIsDesktop } from '@/src/hooks/utils';
import {
  StyledSupportCampaignTitle,
  StyledSupportCampaignTitleFirstLine,
  StyledSupportCampaignTitleSecondLine,
  StyledSupportCampaignTitleSparks,
} from './SupportCampaign.styles';

interface SupportCampaignTitleProps {
  firstLine: string;
  secondLine: string;
  /** Centred and smaller, on a white card (confirmation) */
  centered?: boolean;
}

/** Campaign title: a tilted white pill with sparks, then a blue pill */
export function SupportCampaignTitle({
  firstLine,
  secondLine,
  centered = false,
}: SupportCampaignTitleProps) {
  const isDesktop = useIsDesktop();
  const classNames = [
    centered ? 'center' : '',
    !isDesktop && !centered ? 'mobile' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <StyledSupportCampaignTitle className={classNames}>
      <StyledSupportCampaignTitleFirstLine className={centered ? 'muted' : ''}>
        {firstLine}
        <StyledSupportCampaignTitleSparks aria-hidden="true">
          <svg viewBox="0 0 46 42">
            <g
              stroke={COLORS.extraLightBrown}
              strokeWidth="5"
              strokeLinecap="round"
              fill="none"
            >
              <path d="M8 24 17 7" />
              <path d="M22 28 35 13" />
              <path d="M20 38 39 33" />
            </g>
          </svg>
        </StyledSupportCampaignTitleSparks>
      </StyledSupportCampaignTitleFirstLine>
      <StyledSupportCampaignTitleSecondLine
        className={centered ? 'center' : ''}
      >
        {secondLine}
      </StyledSupportCampaignTitleSecondLine>
    </StyledSupportCampaignTitle>
  );
}

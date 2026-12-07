import React from 'react';
import { useIsDesktop } from '@/src/hooks/utils';
import {
  StyledSupportCampaignTitle,
  StyledSupportCampaignTitleFirstLine,
  StyledSupportCampaignTitleSecondLine,
} from './SupportCampaign.styles';

interface SupportCampaignTitleProps {
  firstLine: string;
  secondLine: string;
  /** Centred and smaller, on a white card (confirmation) */
  centered?: boolean;
}

/** Campaign title: a tilted white pill, then a blue pill */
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
      </StyledSupportCampaignTitleFirstLine>
      <StyledSupportCampaignTitleSecondLine
        className={centered ? 'center' : ''}
      >
        {secondLine}
      </StyledSupportCampaignTitleSecondLine>
    </StyledSupportCampaignTitle>
  );
}

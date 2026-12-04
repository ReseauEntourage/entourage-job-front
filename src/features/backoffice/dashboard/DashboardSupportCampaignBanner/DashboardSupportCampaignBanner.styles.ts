import Link from 'next/link';
import { styled } from 'styled-components';
import { ButtonIcon } from '@/src/components/ui/Button';
import { COLORS } from '@/src/constants/styles';

// Below this width of the banner's own container, the illustration is hidden
const ILLUSTRATION_HIDDEN_MAX_WIDTH = 720;

// Touch area of the button and of the cross
const MIN_TOUCH_SIZE = 44;

export const StyledSupportCampaignBanner = styled.section`
  position: relative;
  overflow: hidden;
  width: 100%;
  box-sizing: border-box;
  margin: 4px 0 10px;
  padding: 36px 48px;
  border-radius: 20px;
  box-shadow: 0 4px 4px 0 rgba(0, 0, 0, 0.05);
  color: ${COLORS.white};
  container-type: inline-size;
  /* The dark teal gradient keeps the text readable over the wave pattern,
     which only shows on the right */
  background:
    linear-gradient(
      90deg,
      rgba(31, 104, 118, 0.96) 0%,
      rgba(31, 104, 118, 0.9) 38%,
      rgba(38, 125, 140, 0.55) 62%,
      rgba(38, 125, 140, 0) 85%
    ),
    ${COLORS.blueShade1} url('/static/img/wave-pattern-blue-pro.png') center /
      cover no-repeat;

  &.mobile {
    padding: 28px 20px;
  }
`;

export const StyledSupportCampaignBannerLayout = styled.div`
  display: flex;
  align-items: center;
  gap: 32px;
`;

export const StyledSupportCampaignBannerText = styled.div`
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.15);
`;

export const StyledSupportCampaignBannerTag = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 12px;
  border-radius: 30px;
  background-color: rgba(255, 255, 255, 0.18);
  font-size: 12px;
  font-weight: 600;
`;

export const StyledSupportCampaignBannerTitle = styled.p`
  margin: 0;
  font-size: 24px;
  font-weight: 600;
  line-height: 1.35;
`;

export const StyledSupportCampaignBannerDescription = styled.p`
  max-width: 520px;
  margin: 0;
  font-size: 14px;
  line-height: 1.6;
`;

export const StyledSupportCampaignBannerActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px;
  margin-top: 8px;
  font-size: 13px;
`;

export const StyledSupportCampaignBannerLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: ${MIN_TOUCH_SIZE}px;
  box-sizing: border-box;
  padding: 10px 22px;
  border: 1px solid ${COLORS.white};
  border-radius: 20px;
  background-color: ${COLORS.white};
  color: ${COLORS.darkBlue};
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  text-shadow: none;
  white-space: nowrap;

  &:focus-visible {
    outline: 2px solid ${COLORS.white};
    outline-offset: 3px;
  }
`;

export const StyledSupportCampaignBannerIllustration = styled.div`
  position: relative;
  flex: none;
  width: 260px;
  height: 150px;
  margin-right: 8px;

  @container (max-width: ${ILLUSTRATION_HIDDEN_MAX_WIDTH - 1}px) {
    display: none;
  }
`;

export const StyledSupportCampaignBannerAvatar = styled.span<{
  $size: number;
  $left: number;
  $top: number;
  $color: string;
}>`
  position: absolute;
  left: ${({ $left }) => $left}px;
  top: ${({ $top }) => $top}px;
  display: block;
  overflow: hidden;
  width: ${({ $size }) => $size}px;
  height: ${({ $size }) => $size}px;
  box-sizing: border-box;
  border: 2px solid ${COLORS.white};
  border-radius: 50%;
  background-color: ${({ $color }) => $color};

  svg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
  }
`;

export const StyledSupportCampaignBannerBubble = styled.span`
  position: absolute;
  left: 150px;
  top: -6px;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 6px 10px;
  border-radius: 14px 14px 14px 4px;
  background-color: ${COLORS.white};
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.12);
  color: ${COLORS.darkBlue};
  font-size: 12px;
  font-weight: 600;
`;

export const StyledSupportCampaignBannerClose = styled(ButtonIcon)`
  position: absolute;
  top: 6px;
  right: 6px;
  min-width: ${MIN_TOUCH_SIZE}px;
  min-height: ${MIN_TOUCH_SIZE}px;
`;

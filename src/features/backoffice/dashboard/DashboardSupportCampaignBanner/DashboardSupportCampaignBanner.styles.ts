import { styled } from 'styled-components';
import { COLORS } from '@/src/constants/styles';

// Below this width of the banner's own container, the text and the button stack
const STACKED_MAX_WIDTH = 560;

export const StyledSupportCampaignBanner = styled.div`
  width: 100%;
  box-sizing: border-box;
  padding: 20px 24px;
  border-radius: 20px;
  background-color: ${COLORS.sectionMuted};
  container-type: inline-size;
`;

export const StyledSupportCampaignBannerLayout = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;

  @container (max-width: ${STACKED_MAX_WIDTH - 1}px) {
    flex-direction: column;
    align-items: flex-start;
  }
`;

export const StyledSupportCampaignBannerText = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: flex-start;
  gap: 6px;
`;

export const StyledSupportCampaignBannerAction = styled.div`
  display: flex;
  flex-shrink: 0;
  flex-direction: column;
  align-items: center;
  gap: 4px;

  button {
    min-height: 44px;
  }
`;

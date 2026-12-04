import { styled } from 'styled-components';
import { COLORS } from '@/src/constants/styles';

// Touch area of the buttons
const MIN_TOUCH_SIZE = 44;

export const StyledSupportCampaignContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 28px;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
`;

export const StyledSupportCampaignIntro = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
`;

export const StyledSupportCampaignSection = styled.section`
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 32px;
  border-radius: 28px;
  background-color: ${COLORS.white};

  &.mobile {
    padding: 20px;
  }
`;

export const StyledSupportCampaignSectionHeader = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;

  button {
    min-height: ${MIN_TOUCH_SIZE}px;
  }
`;

export const StyledSupportCampaignStepTitle = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
`;

export const StyledSupportCampaignStepNumber = styled.span`
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  background-color: ${COLORS.primaryBlue};
  color: ${COLORS.white};
  font-weight: 700;
  font-size: 20px;
`;

export const StyledSupportCampaignTextArea = styled.textarea`
  width: 100%;
  min-height: 230px;
  box-sizing: border-box;
  padding: 22px 26px;
  border: none;
  border-radius: 20px;
  background-color: ${COLORS.sectionMuted};
  color: ${COLORS.black};
  font-family: inherit;
  font-size: 15px;
  line-height: 1.75;
  resize: vertical;

  &:focus {
    outline: 2px solid ${COLORS.darkTeal};
    outline-offset: 3px;
  }
`;

export const StyledSupportCampaignFooter = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 20px;

  button {
    min-height: ${MIN_TOUCH_SIZE}px;
  }
`;

export const StyledSupportCampaignNote = styled.p`
  max-width: 520px;
  margin: 0;
  color: ${COLORS.black};
  font-size: 13px;

  a {
    color: ${COLORS.darkTeal};
  }
`;

export const StyledSupportCampaignCount = styled.strong`
  color: ${COLORS.darkTeal};
  font-weight: 600;
`;

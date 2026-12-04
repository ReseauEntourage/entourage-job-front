import Link from 'next/link';
import { styled } from 'styled-components';
import { BREAKPOINTS, COLORS, HEIGHTS } from '@/src/constants/styles';

// Touch area of the buttons
const MIN_TOUCH_SIZE = 44;

/** Wave pattern of the design system, under the whole page */
export const StyledSupportCampaignBackground = styled.div`
  position: relative;
  overflow: hidden;
  box-sizing: border-box;
  /* Whole height under the header, like the other back-office pages */
  min-height: calc(100vh - ${HEIGHTS.HEADER}px);
  padding: 40px 48px 64px;
  background: ${COLORS.blueShade1} url('/static/img/wave-pattern-blue-pro.png')
    center top / cover no-repeat;

  &.mobile {
    padding: 24px 16px 48px;
  }

  @media (max-width: ${BREAKPOINTS.desktop}px) {
    min-height: calc(100vh - ${HEIGHTS.HEADER_MOBILE}px);
  }
`;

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
  gap: 22px;
`;

/** Pill link back to the dashboard */
export const StyledSupportCampaignBackLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: ${MIN_TOUCH_SIZE}px;
  box-sizing: border-box;
  padding: 8px 16px;
  border-radius: 999px;
  background-color: ${COLORS.white};
  color: ${COLORS.darkTeal};
  font-size: 13px;
  font-weight: 600;
  text-decoration: none;
`;

/** Title in two pills: a tilted white one, then a blue one */
export const StyledSupportCampaignTitle = styled.h1`
  position: relative;
  display: inline-flex;
  flex-direction: column;
  align-items: flex-start;
  margin: 0;
  font-size: 44px;
  font-weight: 900;
  line-height: 1.15;
  letter-spacing: -0.01em;

  &.mobile {
    font-size: 28px;
  }

  &.center {
    align-items: center;
    font-size: 28px;
  }
`;

export const StyledSupportCampaignTitleFirstLine = styled.span`
  position: relative;
  padding: 0.26em 0.85em;
  border-radius: 999px;
  background-color: ${COLORS.white};
  box-shadow: 0 8px 22px rgba(18, 90, 102, 0.18);
  color: ${COLORS.primaryBlue};
  transform: rotate(-2deg);

  /* On a white card: a blue outline keeps the pill visible */
  &.muted {
    border: 2px solid ${COLORS.primaryBlue};
  }
`;

export const StyledSupportCampaignTitleSecondLine = styled.span`
  margin-top: -0.22em;
  margin-left: 1.3em;
  padding: 0.26em 0.85em;
  border-radius: 999px;
  background-color: ${COLORS.primaryBlue};
  box-shadow: 0 8px 22px rgba(18, 90, 102, 0.22);
  color: ${COLORS.white};

  &.center {
    margin-left: 0;
  }
`;

export const StyledSupportCampaignLead = styled.p`
  max-width: 640px;
  margin: 0;
  padding: 14px 22px;
  border-radius: 20px;
  background-color: ${COLORS.white};
  color: ${COLORS.black};
  font-size: 16px;
  line-height: 1.7;

  strong {
    font-weight: 700;
  }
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
`;

export const StyledSupportCampaignStep = styled.div`
  display: flex;
  flex: 1 1 320px;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
`;

export const StyledSupportCampaignStepTitle = styled.h2`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px;
  margin: 0;
  color: ${COLORS.primaryBlue};
  font-size: 24px;
  font-weight: 900;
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
  font-size: 21px;
  font-weight: 900;
`;

/** Text aligned with the title, after the step number */
export const StyledSupportCampaignStepText = styled.p`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  margin: 0 0 0 56px;
  color: ${COLORS.black};
  font-size: 14px;

  &.mobile {
    margin-left: 0;
  }
`;

export const StyledSupportCampaignCount = styled.strong`
  color: ${COLORS.darkTeal};
  font-weight: 600;
`;

export const StyledSupportCampaignPillButton = styled.button`
  /* Always on the right, as in the mockup, even when the header wraps */
  flex: none;
  margin-left: auto;
  min-height: ${MIN_TOUCH_SIZE}px;
  padding: 12px 26px;
  border: none;
  border-radius: 999px;
  background-color: ${COLORS.primaryBlue};
  color: ${COLORS.white};
  font-family: inherit;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid ${COLORS.darkTeal};
    outline-offset: 3px;
  }
`;

export const StyledSupportCampaignGrid = styled.ul`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
  margin: 0;
  padding: 0;
  list-style: none;
`;

export const StyledSupportCampaignEditableBadge = styled.span`
  padding: 4px 14px;
  border-radius: 999px;
  background-color: ${COLORS.lightOrange};
  color: ${COLORS.black};
  font-size: 12px;
  font-weight: 600;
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

export const StyledSupportCampaignError = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 16px;
  border-radius: 20px;
  background-color: ${COLORS.lightOrange};
  color: ${COLORS.black};
  font-size: 14px;
  line-height: 1.6;

  p {
    margin: 0;
  }
`;

export const StyledSupportCampaignFooter = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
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

/** Main action: orange pill, greyed out while nothing is selected */
export const StyledSupportCampaignSendButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-width: 300px;
  min-height: ${MIN_TOUCH_SIZE}px;
  box-sizing: border-box;
  padding: 15px 34px;
  border: none;
  border-radius: 999px;
  background-color: ${COLORS.orangeSocial};
  color: ${COLORS.white};
  font-family: inherit;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;

  &:disabled {
    background-color: ${COLORS.gray};
    color: ${COLORS.darkGray};
    cursor: not-allowed;
  }

  &:focus-visible {
    outline: 2px solid ${COLORS.darkTeal};
    outline-offset: 3px;
  }

  &.mobile {
    width: 100%;
    min-width: 0;
  }
`;

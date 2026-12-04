import Link from 'next/link';
import { keyframes, styled } from 'styled-components';
import { COLORS } from '@/src/constants/styles';

const confettiFall = keyframes`
  0% {
    transform: translate3d(0, 0, 0) rotate(0deg);
    opacity: 1;
  }
  85% {
    opacity: 1;
  }
  100% {
    transform: translate3d(var(--dx), 860px, 0) rotate(var(--rot));
    opacity: 0;
  }
`;

// Over the whole viewport, like in the mockup, without catching clicks
export const StyledConfettiLayer = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1;
  overflow: hidden;
  pointer-events: none;

  @media (prefers-reduced-motion: reduce) {
    display: none;
  }
`;

export const StyledConfetti = styled.span<{
  $left: string;
  $color: string;
  $round: boolean;
  $duration: string;
  $delay: string;
}>`
  position: absolute;
  top: -24px;
  left: ${({ $left }) => $left};
  width: 9px;
  height: ${({ $round }) => ($round ? '9px' : '14px')};
  border-radius: ${({ $round }) => ($round ? '50%' : '3px')};
  background-color: ${({ $color }) => $color};
  animation: ${confettiFall} ${({ $duration }) => $duration}
    cubic-bezier(0.25, 0.6, 0.45, 1) ${({ $delay }) => $delay} 2 both;
`;

export const StyledConfirmationContainer = styled.div`
  position: relative;
  display: flex;
  justify-content: center;
  padding: 16px 0 32px;
`;

export const StyledConfirmationCard = styled.section`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 22px;
  width: 100%;
  max-width: 680px;
  box-sizing: border-box;
  padding: 52px 44px 44px;
  border-radius: 32px;
  background-color: ${COLORS.white};
  text-align: center;

  &.mobile {
    padding: 36px 20px 28px;
  }
`;

export const StyledConfirmationIcon = styled.span`
  position: relative;
  display: block;
  width: 116px;
  height: 116px;
`;

export const StyledConfirmationIconDot = styled.span`
  position: absolute;
  left: -8px;
  bottom: 6px;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: ${COLORS.orangeSocial};
`;

export const StyledConfirmationIconCircle = styled.span`
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background-color: ${COLORS.primaryBlue};
`;

export const StyledConfirmationText = styled.p`
  max-width: 480px;
  margin: 0;
  color: ${COLORS.black};
  font-size: 16px;
  line-height: 1.7;

  strong {
    color: ${COLORS.primaryBlue};
    font-weight: 700;
  }
`;

export const StyledConfirmationRecipients = styled.ul`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 6px;
  margin: 4px 0 0;
  padding: 0;
  list-style: none;

  li {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    width: 72px;
    color: ${COLORS.primaryBlue};
    font-size: 13px;
    font-weight: 700;
  }
`;

export const StyledConfirmationAvatar = styled.span<{ $color: string }>`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background-color: ${({ $color }) => $color};
  color: ${COLORS.white};
  font-size: 18px;
  font-weight: 900;
`;

export const StyledConfirmationActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  width: 100%;
  margin-top: 10px;
`;

const confirmationLinkBase = `
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-height: 44px;
  box-sizing: border-box;
  border-radius: 999px;
  font-size: 15px;
  font-weight: 700;
  text-decoration: none;
`;

export const StyledConfirmationPrimaryLink = styled(Link)`
  ${confirmationLinkBase}
  padding: 15px 34px;
  background-color: ${COLORS.orangeSocial};
  color: ${COLORS.white};
  font-size: 16px;
`;

export const StyledConfirmationSecondaryLink = styled(Link)`
  ${confirmationLinkBase}
  padding: 13px 28px;
  border: 2px solid ${COLORS.primaryBlue};
  background-color: ${COLORS.white};
  color: ${COLORS.darkTeal};
`;

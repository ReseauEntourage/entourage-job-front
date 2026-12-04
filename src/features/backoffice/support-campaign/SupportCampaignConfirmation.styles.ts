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

export const StyledConfettiLayer = styled.div`
  position: absolute;
  inset: 0;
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
  padding: 24px 0 56px;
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
  display: flex;
  align-items: center;
  justify-content: center;
  width: 116px;
  height: 116px;
  border-radius: 50%;
  background-color: ${COLORS.primaryBlue};
`;

export const StyledConfirmationRecipients = styled.ul`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px 16px;
  margin: 0;
  padding: 0;
  list-style: none;

  li {
    color: ${COLORS.primaryBlue};
    font-weight: 700;
  }
`;

export const StyledConfirmationActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;

  button {
    min-height: 44px;
  }
`;

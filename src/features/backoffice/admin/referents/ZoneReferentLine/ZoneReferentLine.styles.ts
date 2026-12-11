import { styled } from 'styled-components';
import { COLORS } from '@/src/constants/styles';

export const StyledReferentCell = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
`;

export const StyledReferentName = styled.div`
  display: flex;
  flex-direction: column;
  min-width: 0;
`;

export const StyledEmail = styled.span`
  overflow-wrap: anywhere;
`;

/** A line as a card, below the desktop breakpoint. */
export const StyledLineCard = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px 0;
  border-top: 1px solid ${COLORS.extraLightGray};
`;

export const StyledLineCardRow = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;

  > :nth-child(2) {
    flex: 1;
    min-width: 0;
  }
`;

export const StyledLineCardEmail = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
`;

export const StyledLineCardFooter = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
`;

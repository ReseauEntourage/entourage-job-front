import { styled } from 'styled-components';
import { COLORS } from '@/src/constants/styles';

export const StyledRefusedContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  text-align: left;
`;

export const StyledRefusedTitle = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;

  h4 {
    margin: 0;
  }
`;

export const StyledRefusedIcon = styled.div`
  flex: none;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: ${COLORS.extraLightOrange};
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const StyledAssignments = styled.ul`
  margin: 0;
  padding: 12px 16px;
  list-style: none;
  background: ${COLORS.lightGray};
  border-radius: 6px;
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const StyledRefusedFooter = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  flex-wrap: wrap;
`;

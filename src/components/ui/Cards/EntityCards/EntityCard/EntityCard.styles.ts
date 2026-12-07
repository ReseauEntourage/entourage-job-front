import { styled } from 'styled-components';
import { COLORS, Color } from '@/src/constants/styles';

export const StyledEntityCard = styled.div<{
  $borderColor?: Color;
  $selected?: boolean;
}>`
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  border-radius: 10px;
  border: ${({ $selected }) => ($selected ? '2px' : '1px')} solid
    ${(props) => COLORS[props.$borderColor ?? 'gray']};
  cursor: pointer;
  transition: box-shadow 0.2s ease-in-out;
  box-sizing: border-box;
  box-shadow: ${({ $selected }) =>
    $selected ? `0 8px 16px 0 ${COLORS.gray}` : 'none'};
  &:hover {
    box-shadow: 0 8px 16px 0 ${COLORS.gray};
  }
  &:focus-visible {
    outline: 2px solid ${COLORS.primaryBlue};
    outline-offset: 3px;
  }
`;

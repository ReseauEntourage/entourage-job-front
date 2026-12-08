import { styled } from 'styled-components';
import { sizesPx } from '@/src/components/ui/Text/Text.utils';
import { COLORS } from '@/src/constants/styles';

export const StyledBreachedAlert = styled.div`
  display: flex;
  gap: 12px;
  margin-top: 8px;
  padding: 12px 16px;
  background-color: ${COLORS.extraLightRed};
  border: 1px solid ${COLORS.lightRed};
  border-radius: 10px;
  color: ${COLORS.black};
  font-size: ${sizesPx.desktop.small}px;
  line-height: 1.5;
  > svg {
    flex: none;
    margin-top: 2px;
  }
  strong {
    font-weight: 600;
  }
`;

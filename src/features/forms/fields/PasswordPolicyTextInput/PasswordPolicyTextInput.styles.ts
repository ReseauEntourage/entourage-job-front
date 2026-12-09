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

// Rule error under the field: alert icon then the message, as in the mockup
export const StyledPasswordError = styled.p`
  display: flex;
  gap: 8px;
  margin: 8px 0 0;
  color: ${COLORS.darkOrange};
  font-size: ${sizesPx.desktop.small}px;
  line-height: 1.5;
  > svg {
    flex: none;
    margin-top: 2px;
  }
`;

import { styled } from 'styled-components';
import { sizesPx } from '@/src/components/ui/Text/Text.utils';
import { COLORS } from '@/src/constants/styles';

export const StyledPasswordMeter = styled.div`
  height: 3px;
  background-color: ${COLORS.lightGray};
`;

export const StyledPasswordMeterFill = styled.div<{
  $width: string;
  $color: string;
}>`
  height: 3px;
  width: ${({ $width }) => $width};
  background-color: ${({ $color }) => $color};
  transition: width 0.15s ease-out;
`;

export const StyledPasswordCriterias = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 8px;
  font-size: ${sizesPx.desktop.small}px;
  line-height: 1.5;
`;

export const StyledPasswordGuide = styled.p<{ $color: string }>`
  margin: 0;
  color: ${({ $color }) => $color};
  &:empty {
    display: none;
  }
`;

// Read by screen readers only: announces the changes of state of the guide
export const StyledPasswordAnnouncement = styled.span`
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
`;

export const StyledPasswordTipsToggle = styled.button`
  align-self: flex-start;
  background: none;
  border: 0;
  padding: 0;
  color: ${COLORS.darkBlue};
  cursor: pointer;
  text-decoration: underline;
  font-family: Poppins, sans-serif;
  font-size: ${sizesPx.desktop.small}px;
`;

export const StyledPasswordTips = styled.ul`
  margin: 0;
  padding: 12px 16px 12px 32px;
  background-color: ${COLORS.lightGray};
  border-radius: 10px;
  color: ${COLORS.darkGray};
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

import { styled } from 'styled-components';
import { COLORS, FONT_WEIGHTS } from '@/src/constants/styles';
import { LINE_HEIGHT_MULTIPLIER } from '../Text/Text.utils';
import { ButtonProps, ButtonSize } from './Button.types';
import {
  BUTTON_CIRCLE_RADIUS,
  BUTTON_DEFAULT_RADIUS,
  BUTTON_ROUNDED_RADIUS,
  BUTTON_SIZES,
  BUTTON_STYLES,
} from './button.constants';

export const StyledButton = styled.button<{
  $variant: ButtonProps['variant'];
  size: ButtonSize;
  $rounded: ButtonProps['rounded'];
  color?: ButtonProps['color'];
  $align?: ButtonProps['align'];
  $weight?: ButtonProps['weight'];
}>`
  align-items: center;
  justify-content: ${({ $align }) =>
    $align === 'left' ? 'flex-start' : 'center'};
  box-sizing: border-box;
  cursor: pointer;
  display: flex;
  font-family: 'Poppins', sans-serif;
  font-weight: ${({ $weight }) => FONT_WEIGHTS[$weight || 'medium']};
  text-align: ${({ $align }) => $align ?? 'center'};
  line-height: ${({ size }) =>
    BUTTON_SIZES[size].fontSize * LINE_HEIGHT_MULTIPLIER}px;

  border: ${(props) => {
      return BUTTON_STYLES.border[props.$variant || 'default'] || COLORS.white;
    }}
    solid
    ${(props) => {
      return BUTTON_STYLES.borderSize[props.$variant || 'default'] || '1px';
    }};

  background-color: ${({ $variant }) => {
    return BUTTON_STYLES.backgroundColor[$variant || 'default'] || COLORS.white;
  }};

  color: ${({ color, $variant }) => {
    if (color) {
      return COLORS[color];
    }
    return BUTTON_STYLES.color[$variant || 'default'] || COLORS.white;
  }};

  border-radius: ${({ $rounded }) => {
    if ($rounded === 'circle') {
      return BUTTON_CIRCLE_RADIUS;
    }
    if ($rounded === 'square') {
      return BUTTON_DEFAULT_RADIUS;
    }
    return $rounded ? BUTTON_ROUNDED_RADIUS : BUTTON_DEFAULT_RADIUS;
  }};

  padding: ${({ $rounded, $variant, size }) => {
    // An icon-only button keeps the same box whatever its corners
    if ($rounded === 'circle' || $rounded === 'square') {
      return BUTTON_SIZES[size].paddingCircle;
    }
    if ($variant === 'text') {
      return `0px`;
    }
    return BUTTON_SIZES[size].padding;
  }};

  font-size: ${({ size }) => {
    return `${BUTTON_SIZES[size].fontSize}px`;
  }};

  &:hover {
    transition: 0.2s ease-in-out;

    background-color: ${({ $variant }) => {
      return (
        BUTTON_STYLES.hoverBackgroundColor[$variant || 'default'] ||
        COLORS.white
      );
    }};

    border: ${({ $variant }) => {
        return BUTTON_STYLES.hoverBorder[$variant || 'default'] || COLORS.white;
      }}
      solid 1px;

    color: ${({ $variant }) => {
      return BUTTON_STYLES.hoverColor[$variant || 'default'] || COLORS.white;
    }};
  }

  &:disabled {
    ${({ $variant }) => {
      if ($variant === 'text') {
        return `
          background-color: transparent;
          color: ${COLORS.mediumGray};
          border: none;

        `;
      }
      return `
        background-color: ${COLORS.gray};
        color: ${COLORS.darkGray};
        border: ${COLORS.gray} solid 1px;

    `;
    }}
    cursor: not-allowed;
  }
`;

export const StyledCenteredButtonContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  margin-top: 0px;
`;

// Announced by screen readers only, for a link that opens in a new tab
export const StyledButtonNewTabLabel = styled.span`
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
`;

import { css, styled } from 'styled-components';
import { COLORS } from '@/src/constants/styles';
import {
  commonInputContainerStyles,
  commonInputStyles,
} from '../Inputs.styles';

export const StyledTextInputGroupForm = styled.div<{
  disabled?: boolean;
  $noMarginBottom?: boolean;
}>`
  ${() => commonInputContainerStyles}
  ${({ $noMarginBottom }) => $noMarginBottom && 'margin-bottom: 0;'}
  input {
    ${() => commonInputStyles}
    &.secondary {
      padding: 16px 36px;
      border: #d9d9d9 1px solid;
      border-radius: 30px;
      width: 100%;
      line-height: normal;
    }
    &::placeholder {
      color: ${COLORS.mediumGray};
    }
    &:focus-visible {
      outline: none;
    }
  }
`;

export const StyledTextInputWrapper = styled.div<{
  $framed?: boolean;
  $frameColor?: string;
}>`
  position: relative;
  ${({ $framed, $frameColor }) =>
    $framed &&
    css`
      border: 2px solid ${$frameColor || COLORS.gray};
      border-radius: 8px;
      overflow: hidden;
      &:focus-within {
        border-color: ${$frameColor || COLORS.primaryBlue};
      }
      input,
      input:hover,
      input:focus {
        border: 0;
        border-radius: 0;
      }
    `}
`;

export const StyledEyeIconWrapper = styled.div`
  position: absolute;
  right: 16px;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  align-items: center;
`;

export const StyledLabelRow = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
`;

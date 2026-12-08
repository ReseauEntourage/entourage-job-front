import React, { ChangeEvent, ReactNode, useState } from 'react';
import { Text } from '@/src/components/ui';
import { ButtonIcon } from '../../Button';
import { LucidIcon } from '../../Icons/LucidIcon';
import { Tooltip } from '../../Tooltip';
import {
  StyledAnnotations,
  StyledAnnotationsErrorMessage,
  StyledAnnotationsHint,
  StyledInputLabel,
  StyledLimit,
  StyledLimitContainer,
} from '../Inputs.styles';
import { CommonInputProps } from '../Inputs.types';
import {
  StyledTextInputGroupForm,
  StyledTextInputWrapper,
  StyledEyeIconWrapper,
  StyledLabelRow,
} from './TextInput.styles';

interface TextInputProps extends CommonInputProps<string, HTMLInputElement> {
  maxLength?: number;
  type?: 'text' | 'password' | 'email';
  style?: 'secondary';
  // Help text under the field, on the left of the counter
  hint?: ReactNode;
  // Rendered inside the field frame, under the input (e.g. a progress line)
  inputAddon?: ReactNode;
  // Colour of the field frame when inputAddon is set
  frameColor?: string;
  // Rendered between the field and its error message
  afterInput?: ReactNode;
  describedBy?: string;
}

export function TextInput({
  id,
  name,
  title,
  placeholder,
  value,
  onChange,
  onBlur,
  type = 'text',
  style,
  maxLength,
  showLabel = false,
  hidden = false,
  disabled = false,
  labelTooltip,
  inputRef,
  error,
  errorContent,
  hint,
  inputAddon,
  frameColor,
  afterInput,
  describedBy,
  noMarginBottom = false,
}: TextInputProps) {
  const [contextType, setContextType] = useState(type);
  const isPasswordContextType = contextType === 'password';
  const toggleContextType = () => {
    setContextType(isPasswordContextType ? 'text' : 'password');
  };

  if (hidden) {
    return null;
  }
  const remainingCharacters = (maxLength || 0) - (value || '').length;
  const shouldShowFooter = !!error || !!maxLength || !!hint;

  return (
    <StyledTextInputGroupForm
      disabled={disabled}
      $noMarginBottom={noMarginBottom}
    >
      {showLabel &&
        (labelTooltip ? (
          <StyledLabelRow>
            <StyledInputLabel htmlFor={id}>{title}</StyledInputLabel>
            <Tooltip content={labelTooltip} placement="right" width={300}>
              <LucidIcon name="CircleQuestionMark" size={14} />
            </Tooltip>
          </StyledLabelRow>
        ) : (
          <StyledInputLabel htmlFor={id}>{title}</StyledInputLabel>
        ))}
      <StyledTextInputWrapper $framed={!!inputAddon} $frameColor={frameColor}>
        <input
          ref={inputRef}
          value={value || ''}
          className={`${value ? '' : 'empty-value'} ${style || ''}`}
          onChange={(event: ChangeEvent<HTMLInputElement>) =>
            onChange(event.target.value)
          }
          onBlur={onBlur}
          disabled={disabled}
          type={contextType || 'text'}
          placeholder={
            (showLabel ? placeholder : placeholder || (title as string)) ||
            'Écrivez'
          }
          name={name}
          // maxLength={maxLength}
          id={id}
          data-testid={id}
          aria-describedby={describedBy}
        />
        {type === 'password' && (
          <StyledEyeIconWrapper>
            {isPasswordContextType ? (
              <ButtonIcon
                icon={<LucidIcon name="EyeOff" size={15} />}
                onClick={toggleContextType}
                variant="text"
              />
            ) : (
              <ButtonIcon
                icon={<LucidIcon name="Eye" size={15} />}
                onClick={toggleContextType}
                variant="text"
              />
            )}
          </StyledEyeIconWrapper>
        )}
        {inputAddon}
      </StyledTextInputWrapper>
      {afterInput}
      {shouldShowFooter && (
        <StyledAnnotations>
          {error && (
            <StyledAnnotationsErrorMessage error={error}>
              {errorContent}
            </StyledAnnotationsErrorMessage>
          )}
          {hint && <StyledAnnotationsHint>{hint}</StyledAnnotationsHint>}
          {maxLength && (
            <StyledLimitContainer>
              <StyledLimit>
                {remainingCharacters >= 0 ? (
                  <Text size="small" color="darkGray">
                    {remainingCharacters} caractère(s) restant(s)
                  </Text>
                ) : (
                  <Text size="small" color="lightRed">
                    Limite dépassée de {Math.abs(remainingCharacters)}
                    caractères(s)
                  </Text>
                )}
              </StyledLimit>
            </StyledLimitContainer>
          )}
        </StyledAnnotations>
      )}
    </StyledTextInputGroupForm>
  );
}

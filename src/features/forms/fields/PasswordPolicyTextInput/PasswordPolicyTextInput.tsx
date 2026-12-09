import React, { ComponentProps, useId } from 'react';
import { LucidIcon } from '@/src/components/ui/Icons/LucidIcon';
import { TextInput } from '@/src/components/ui/Inputs/TextInput';
import { COLORS } from '@/src/constants/styles';
import {
  PasswordCriterias,
  PasswordMeter,
  getPasswordProgressColor,
} from '@/src/features/backoffice/parameters/ChangePasswordCard/PasswordCriterias';
import {
  BREACHED_PASSWORD_ADVICE,
  BREACHED_PASSWORD_MESSAGE,
  usePasswordPolicy,
} from '@/src/features/password-policy';
import {
  StyledBreachedAlert,
  StyledPasswordError,
} from './PasswordPolicyTextInput.styles';

type PasswordPolicyTextInputProps = ComponentProps<typeof TextInput>;

/**
 * A new-password field: progress line in the frame, then the guide and the
 * advice, then the error, preceded by an alert icon. A leaked password gets
 * its own alert block.
 */
export const PasswordPolicyTextInput = (
  props: PasswordPolicyTextInputProps
) => {
  const { value, error } = props;
  const { policy } = usePasswordPolicy();
  const guideId = useId();
  const password = value || '';
  const isBreached = error?.message === BREACHED_PASSWORD_MESSAGE;

  let frameColor: string | undefined;
  if (error) {
    frameColor = COLORS.lightRed;
  } else if (policy && password) {
    frameColor = getPasswordProgressColor(password, policy);
    // Blue only marks the line: the frame stays neutral while typing
    frameColor = frameColor === COLORS.primaryBlue ? undefined : frameColor;
  }

  return (
    <TextInput
      {...props}
      // The error is rendered below, with its icon
      error={undefined}
      describedBy={guideId}
      frameColor={frameColor}
      inputAddon={<PasswordMeter value={password} />}
      afterInput={
        <>
          <PasswordCriterias value={password} guideId={guideId} />
          {error?.message && !isBreached && (
            <StyledPasswordError role="alert">
              <LucidIcon
                name="CircleExclamationPoint"
                size={16}
                color={COLORS.darkOrange}
              />
              <span>{error.message}</span>
            </StyledPasswordError>
          )}
          {isBreached && (
            <StyledBreachedAlert role="alert">
              <LucidIcon
                name="TriangleExclamationPoint"
                size={18}
                color={COLORS.darkOrange}
              />
              <div>
                <strong>{BREACHED_PASSWORD_MESSAGE}</strong>
                <br />
                {BREACHED_PASSWORD_ADVICE}
              </div>
            </StyledBreachedAlert>
          )}
        </>
      }
    />
  );
};

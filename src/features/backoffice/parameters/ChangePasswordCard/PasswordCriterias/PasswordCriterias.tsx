import React, { useId, useState } from 'react';
import { PasswordPolicy } from '@/src/api/types';
import { COLORS } from '@/src/constants/styles';
import {
  passwordLength,
  usePasswordPolicy,
} from '@/src/features/password-policy';
import {
  StyledPasswordCriterias,
  StyledPasswordGuide,
  StyledPasswordMeter,
  StyledPasswordMeterFill,
  StyledPasswordTips,
  StyledPasswordTipsToggle,
} from './PasswordCriterias.styles';

export const GENERIC_PASSWORD_GUIDE =
  "Choisissez un mot de passe long, par exemple une phrase de plusieurs mots. Il sera vérifié à l'envoi.";

const pluralize = (count: number, word: string) =>
  `${count} ${word}${count > 1 ? 's' : ''}`;

/** Colour of the progress line and of the field frame */
export function getPasswordProgressColor(
  value: string,
  policy: PasswordPolicy
) {
  const length = passwordLength(value);
  if (length > policy.maxLength) {
    return COLORS.lightRed;
  }
  return length >= policy.minLength ? COLORS.green : COLORS.primaryBlue;
}

function getGuide(value: string, policy: PasswordPolicy | null) {
  if (!policy) {
    return { text: GENERIC_PASSWORD_GUIDE, color: COLORS.darkGray };
  }
  const length = passwordLength(value);
  if (length === 0) {
    const noTypes =
      policy.requiredCharacterTypes.length === 0
        ? ', sans majuscule ni chiffre obligatoires'
        : '';
    return {
      text: `Au moins ${policy.minLength} caractères${noTypes} : une phrase de quelques mots, c'est parfait.`,
      color: COLORS.darkGray,
    };
  }
  if (length > policy.maxLength) {
    return {
      text: `Trop long : ${length} caractères, ${policy.maxLength} au maximum.`,
      color: COLORS.darkOrange,
    };
  }
  if (length < policy.minLength) {
    return {
      text: `Encore ${pluralize(policy.minLength - length, 'caractère')}…`,
      color: COLORS.darkGray,
    };
  }
  // Length reached: the green line and frame say it, no message
  return { text: '', color: COLORS.mediumGreen };
}

/** Progress line under the field; nothing while the rule is unavailable */
export const PasswordMeter = ({ value }: { value: string }) => {
  const { policy } = usePasswordPolicy();
  if (!policy) {
    return null;
  }
  const length = passwordLength(value);
  const width = `${Math.min(100, Math.round((length / policy.minLength) * 100))}%`;
  return (
    <StyledPasswordMeter aria-hidden="true">
      <StyledPasswordMeterFill
        $width={width}
        $color={getPasswordProgressColor(value, policy)}
      />
    </StyledPasswordMeter>
  );
};

/**
 * The sentence that follows the typing (announced by screen readers) and the
 * foldable advice, read from the rule served by the API.
 */
export const PasswordCriterias = ({
  value,
  guideId,
}: {
  value: string;
  guideId?: string;
}) => {
  const { policy } = usePasswordPolicy();
  const [tipsOpen, setTipsOpen] = useState(false);
  const tipsId = useId();
  const guide = getGuide(value, policy);

  return (
    <StyledPasswordCriterias>
      <StyledPasswordGuide id={guideId} aria-live="polite" $color={guide.color}>
        {guide.text}
      </StyledPasswordGuide>
      {policy && (
        <>
          <StyledPasswordTipsToggle
            type="button"
            aria-expanded={tipsOpen}
            aria-controls={tipsId}
            onClick={() => setTipsOpen(!tipsOpen)}
          >
            {tipsOpen
              ? 'Masquer les conseils'
              : 'Conseils pour un bon mot de passe'}
          </StyledPasswordTipsToggle>
          {tipsOpen && (
            <StyledPasswordTips id={tipsId}>
              {policy.requiredCharacterTypes.length === 0 && (
                <li>
                  Majuscules, chiffres et caractères spéciaux ne sont pas
                  obligatoires.
                </li>
              )}
              {policy.rejectsBreachedPasswords && (
                <li>Pas de mot de passe trop courant.</li>
              )}
              <li>
                Une phrase facile à retenir, comme « {policy.examplePassphrase}{' '}
                », fonctionne bien. Inventez la vôtre : l&apos;exemple lui-même
                est refusé.
              </li>
            </StyledPasswordTips>
          )}
        </>
      )}
    </StyledPasswordCriterias>
  );
};

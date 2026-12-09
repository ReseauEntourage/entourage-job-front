import { Api } from '@/src/api';
import { PasswordPolicy } from '@/src/api/types';

// Loaded once per session; shared by the hook and the form rules
let loadedPolicy: PasswordPolicy | null = null;
let pendingPolicy: Promise<PasswordPolicy | null> | null = null;

export const PASSWORD_POLICY_ERRORS = [
  'PASSWORD_TOO_SHORT',
  'PASSWORD_TOO_LONG',
  'PASSWORD_IS_EXAMPLE',
  'PASSWORD_BREACHED',
] as const;

export type PasswordPolicyError = (typeof PASSWORD_POLICY_ERRORS)[number];

export const isPasswordPolicyError = (
  value: unknown
): value is PasswordPolicyError =>
  PASSWORD_POLICY_ERRORS.includes(value as PasswordPolicyError);

export const BREACHED_PASSWORD_MESSAGE =
  'Ce mot de passe est trop courant ou a été exposé dans une fuite de données.';
export const BREACHED_PASSWORD_ADVICE =
  'Choisissez-en un autre, par exemple une phrase de plusieurs mots.';

/** Length in code points, as the API counts it: an emoji is one character */
export const passwordLength = (password: string) => [...password].length;

/** Same normalisation as the API to recognise the help's example */
export const normalizePassphrase = (password: string) =>
  password.trim().replace(/\s+/g, ' ').toLowerCase();

/**
 * The checks the front can make on its own; leaked passwords are only known
 * to the API. Returns null when nothing is wrong.
 */
export function checkPassword(
  password: string,
  policy: PasswordPolicy
): PasswordPolicyError | null {
  const length = passwordLength(password);
  if (length < policy.minLength) {
    return 'PASSWORD_TOO_SHORT';
  }
  if (length > policy.maxLength) {
    return 'PASSWORD_TOO_LONG';
  }
  if (
    normalizePassphrase(password) ===
    normalizePassphrase(policy.examplePassphrase)
  ) {
    return 'PASSWORD_IS_EXAMPLE';
  }
  return null;
}

export function getPasswordPolicyErrorMessage(
  error: PasswordPolicyError,
  policy: PasswordPolicy | null
): string {
  switch (error) {
    case 'PASSWORD_TOO_SHORT':
      return policy
        ? `Votre mot de passe doit contenir au moins ${policy.minLength} caractères.`
        : 'Votre mot de passe est trop court.';
    case 'PASSWORD_TOO_LONG':
      return policy
        ? `Votre mot de passe ne doit pas dépasser ${policy.maxLength} caractères.`
        : 'Votre mot de passe est trop long.';
    case 'PASSWORD_IS_EXAMPLE':
      return "Cette phrase est l'exemple de l'aide : choisissez votre propre phrase.";
    case 'PASSWORD_BREACHED':
      return BREACHED_PASSWORD_MESSAGE;
  }
}

/** The PASSWORD_* code of a 400 from the API, if any */
export function getPasswordPolicyApiError(
  error: unknown
): PasswordPolicyError | null {
  const response = (
    error as {
      isAxiosError?: boolean;
      response?: { status?: number; data?: { message?: unknown } };
    }
  )?.response;
  const message = response?.data?.message;
  return response?.status === 400 &&
    PASSWORD_POLICY_ERRORS.includes(message as PasswordPolicyError)
    ? (message as PasswordPolicyError)
    : null;
}

/**
 * Shows a PASSWORD_* refusal of the API under the password field. Returns
 * false when the error is something else, for the caller to handle.
 */
export function showPasswordPolicyApiError(
  error: unknown,
  setFieldError: (message: string) => void
): boolean {
  const code = getPasswordPolicyApiError(error);
  if (!code) {
    return false;
  }
  setFieldError(getPasswordPolicyErrorMessage(code, loadedPolicy));
  return true;
}

export function loadPasswordPolicy(): Promise<PasswordPolicy | null> {
  if (!pendingPolicy) {
    pendingPolicy = Promise.resolve()
      .then(() => Api.getAuthPasswordPolicy())
      .then(({ data }) => {
        if (!data) {
          throw new Error('Empty password policy');
        }
        loadedPolicy = data;
        return data;
      })
      .catch(() => {
        // Not cached: a later form tries again. Meanwhile the API decides.
        pendingPolicy = null;
        return null;
      });
  }
  return pendingPolicy;
}

export const getLoadedPasswordPolicy = () => loadedPolicy;

/** For tests only */
export function resetPasswordPolicyCache() {
  loadedPolicy = null;
  pendingPolicy = null;
}

/**
 * Validation rule of a password field: blocks only what the front knows
 * for sure, and nothing while the rule is unavailable.
 */
export function validatePasswordAgainstPolicy(value: unknown): true | string {
  const policy = getLoadedPasswordPolicy();
  if (!policy || typeof value !== 'string' || !value) {
    return true;
  }
  const error = checkPassword(value, policy);
  return error ? getPasswordPolicyErrorMessage(error, policy) : true;
}

jest.mock('@/src/api');

import { AxiosResponse } from 'axios';
// eslint-disable-next-line import-x/no-named-as-default
import expect from 'expect';
import { PasswordPolicy } from '@/src/api/types';
import { getMockedApi } from '@/src/store/testUtils/mockApi';
import {
  checkPassword,
  getPasswordPolicyApiError,
  loadPasswordPolicy,
  passwordLength,
  resetPasswordPolicyCache,
  validatePasswordAgainstPolicy,
} from './passwordPolicy';

const mockedApi = getMockedApi();

export const POLICY: PasswordPolicy = {
  minLength: 12,
  maxLength: 128,
  requiredCharacterTypes: [],
  rejectsBreachedPasswords: true,
  examplePassphrase: 'ensemble, on ouvre des portes',
};

describe('passwordPolicy', () => {
  beforeEach(() => {
    resetPasswordPolicyCache();
    jest.clearAllMocks();
  });

  describe('checkPassword', () => {
    it('refuses 11 characters and accepts 12', () => {
      expect(checkPassword('Abcdef1!xyz', POLICY)).toBe('PASSWORD_TOO_SHORT');
      expect(checkPassword('abcdefghijkl', POLICY)).toBeNull();
    });

    it('counts an emoji as one character', () => {
      const elevenAndEmoji = 'abcdefghijk🔒';
      expect(passwordLength(elevenAndEmoji)).toBe(12);
      expect(checkPassword(elevenAndEmoji, POLICY)).toBeNull();
    });

    it('refuses more than the maximum length', () => {
      expect(checkPassword('a'.repeat(129), POLICY)).toBe('PASSWORD_TOO_LONG');
      expect(checkPassword('a'.repeat(128), POLICY)).toBeNull();
    });

    it('refuses the example whatever its case and spaces', () => {
      expect(checkPassword('  Ensemble,  on  ouvre des Portes ', POLICY)).toBe(
        'PASSWORD_IS_EXAMPLE'
      );
      expect(
        checkPassword('ensemble, on ouvre des portes closes', POLICY)
      ).toBeNull();
    });
  });

  describe('validatePasswordAgainstPolicy', () => {
    it('blocks nothing while the rule is unavailable', async () => {
      mockedApi.getAuthPasswordPolicy.mockRejectedValue(new Error('down'));
      expect(await loadPasswordPolicy()).toBeNull();
      expect(validatePasswordAgainstPolicy('short')).toBe(true);
    });

    it('uses the rule once loaded, fetched only once', async () => {
      mockedApi.getAuthPasswordPolicy.mockResolvedValue({
        data: POLICY,
      } as AxiosResponse<PasswordPolicy>);
      await Promise.all([loadPasswordPolicy(), loadPasswordPolicy()]);
      expect(mockedApi.getAuthPasswordPolicy).toHaveBeenCalledTimes(1);
      expect(validatePasswordAgainstPolicy('Abcdef1!xyz')).toBe(
        'Votre mot de passe doit contenir au moins 12 caractères.'
      );
      expect(
        validatePasswordAgainstPolicy("mon chat aime le soleil d'hiver")
      ).toBe(true);
    });
  });

  describe('getPasswordPolicyApiError', () => {
    const apiError = (status: number, message: string) => ({
      isAxiosError: true,
      response: { status, data: { message } },
    });

    it('reads the PASSWORD_* code of a 400', () => {
      expect(
        getPasswordPolicyApiError(apiError(400, 'PASSWORD_BREACHED'))
      ).toBe('PASSWORD_BREACHED');
      expect(getPasswordPolicyApiError(apiError(400, 'OTHER'))).toBeNull();
      expect(
        getPasswordPolicyApiError(apiError(401, 'PASSWORD_TOO_SHORT'))
      ).toBeNull();
      expect(getPasswordPolicyApiError(new Error('boom'))).toBeNull();
    });
  });
});

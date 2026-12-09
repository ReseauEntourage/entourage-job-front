jest.mock('@/src/api');

// eslint-disable-next-line import-x/no-named-as-default
import expect from 'expect';
import { STORAGE_KEYS } from '@/src/constants';
import { createTestStore } from '@/src/store/testUtils/createTestStore';
import { flushPromises } from '@/src/store/testUtils/flushPromises';
import { getMockedApi } from '@/src/store/testUtils/mockApi';
import { seedAccessToken } from '@/src/store/testUtils/seedAccessToken';
import { selectFetchCurrentProfileStatus } from '@/src/use-cases/current-user';
import { VerifyEmailTokenErrorType } from './authentication.adapters';
import {
  autologinSelectors,
  logoutSelectors,
  sendVerifyEmailSelectors,
  verifyEmailTokenSelectors,
} from './authentication.selectors';
import { slice } from './authentication.slice';

const { actions } = slice;
const mockedApi = getMockedApi();

function buildAxiosError(status: number, message?: string) {
  return {
    isAxiosError: true,
    response: {
      status,
      data: message ? { message } : undefined,
    },
  };
}

describe('authentication api', () => {
  afterEach(() => {
    jest.clearAllMocks();
    localStorage.clear();
  });

  describe('preloadedState (replaces initSaga)', () => {
    it('loads the access token from localStorage when creating the store', () => {
      seedAccessToken('some-token');

      const store = createTestStore();

      expect(store.getState().authentication.accessToken).toBe('some-token');
    });

    it('leaves the access token null when nothing was seeded', () => {
      const store = createTestStore();

      expect(store.getState().authentication.accessToken).toBeNull();
    });
  });

  describe('loginRequested (trigger listener)', () => {
    it('logs in and stores the access token on success', async () => {
      const store = createTestStore();
      mockedApi.postAuthLogin.mockResolvedValue({
        data: { token: 'token-123' },
      } as any);

      store.dispatch(
        actions.loginRequested({ email: 'User@Example.com', password: 'pw' })
      );
      await flushPromises();

      expect(store.getState().authentication.accessToken).toBe('token-123');
      expect(store.getState().authentication.loginError).toBeNull();
      expect(localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN)).toBe('token-123');
      expect(mockedApi.postAuthLogin).toHaveBeenCalledWith({
        email: 'user@example.com',
        password: 'pw',
      });
    });

    it('sets UNVERIFIED_EMAIL for a 401 unverified-email error', async () => {
      const store = createTestStore();
      mockedApi.postAuthLogin.mockRejectedValue(
        buildAxiosError(401, 'UNVERIFIED_EMAIL')
      );

      store.dispatch(
        actions.loginRequested({ email: 'user@example.com', password: 'pw' })
      );
      await flushPromises();

      expect(store.getState().authentication.loginError).toBe(
        'UNVERIFIED_EMAIL'
      );
    });

    it('sets INVALID_CREDENTIALS for a generic error', async () => {
      const store = createTestStore();
      mockedApi.postAuthLogin.mockRejectedValue(new Error('boom'));

      store.dispatch(
        actions.loginRequested({ email: 'user@example.com', password: 'pw' })
      );
      await flushPromises();

      expect(store.getState().authentication.loginError).toBe(
        'INVALID_CREDENTIALS'
      );
    });

    it('ends up with RATE_LIMIT and the account delay for a 429 error', async () => {
      const store = createTestStore();
      mockedApi.postAuthLogin.mockRejectedValue({
        ...buildAxiosError(429),
        response: {
          status: 429,
          headers: { 'retry-after-account': '900', 'retry-after': '30' },
        },
      });

      store.dispatch(
        actions.loginRequested({ email: 'user@example.com', password: 'pw' })
      );
      await flushPromises();

      expect(store.getState().authentication.loginError).toBe('RATE_LIMIT');
      expect(store.getState().authentication.loginRetryAfterSeconds).toBe(900);
      expect(store.getState().authentication.isLoginBlockedForAccount).toBe(
        true
      );
    });

    it('falls back on Retry-After for another limit', async () => {
      const store = createTestStore();
      mockedApi.postAuthLogin.mockRejectedValue({
        ...buildAxiosError(429),
        response: { status: 429, headers: { 'retry-after': '30' } },
      });

      store.dispatch(
        actions.loginRequested({ email: 'user@example.com', password: 'pw' })
      );
      await flushPromises();

      expect(store.getState().authentication.loginRetryAfterSeconds).toBe(30);
      expect(store.getState().authentication.isLoginBlockedForAccount).toBe(
        false
      );
    });
  });

  describe('logoutRequested (trigger listener)', () => {
    it('logs out successfully and removes the access token from localStorage', async () => {
      seedAccessToken('token-123');
      const store = createTestStore();
      expect(localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN)).toBe('token-123');

      store.dispatch(actions.logoutRequested());
      await flushPromises();

      expect(logoutSelectors.selectIsLogoutSucceeded(store.getState())).toBe(
        true
      );
      expect(store.getState().authentication.accessToken).toBeNull();
      expect(localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN)).toBeNull();
    });
  });

  describe('verifyEmailTokenRequested (trigger listener)', () => {
    it('succeeds when the API call resolves', async () => {
      const store = createTestStore();
      mockedApi.postAuthVerifyEmailToken.mockResolvedValue({} as any);

      store.dispatch(
        actions.verifyEmailTokenRequested({ token: 'email-token' })
      );
      await flushPromises();

      expect(
        verifyEmailTokenSelectors.selectVerifyEmailTokenStatus(store.getState())
      ).toBe('SUCCEEDED');
    });

    it('sets ALREADY_VERIFIED when the email was already verified', async () => {
      const store = createTestStore();
      mockedApi.postAuthVerifyEmailToken.mockRejectedValue(
        buildAxiosError(400, 'EMAIL_ALREADY_VERIFIED')
      );

      store.dispatch(
        actions.verifyEmailTokenRequested({ token: 'email-token' })
      );
      await flushPromises();

      expect(
        verifyEmailTokenSelectors.selectVerifyEmailTokenStatus(store.getState())
      ).toBe('FAILED');
      expect(store.getState().authentication.verifyEmailTokenError).toBe(
        VerifyEmailTokenErrorType.ALREADY_VERIFIED
      );
    });

    it('sets TOKEN_EXPIRED when the token has expired', async () => {
      const store = createTestStore();
      mockedApi.postAuthVerifyEmailToken.mockRejectedValue(
        buildAxiosError(400, 'TOKEN_EXPIRED')
      );

      store.dispatch(
        actions.verifyEmailTokenRequested({ token: 'email-token' })
      );
      await flushPromises();

      expect(store.getState().authentication.verifyEmailTokenError).toBe(
        VerifyEmailTokenErrorType.TOKEN_EXPIRED
      );
    });

    it('sets TOKEN_INVALID for any other error', async () => {
      const store = createTestStore();
      mockedApi.postAuthVerifyEmailToken.mockRejectedValue(new Error('boom'));

      store.dispatch(
        actions.verifyEmailTokenRequested({ token: 'email-token' })
      );
      await flushPromises();

      expect(store.getState().authentication.verifyEmailTokenError).toBe(
        VerifyEmailTokenErrorType.TOKEN_INVALID
      );
    });
  });

  describe('sendVerifyEmailRequested (trigger listener)', () => {
    it('succeeds when the API call resolves', async () => {
      const store = createTestStore();
      mockedApi.postAuthSendVerifyEmail.mockResolvedValue({} as any);

      store.dispatch(
        actions.sendVerifyEmailRequested({ email: 'user@example.com' })
      );
      await flushPromises();

      expect(
        sendVerifyEmailSelectors.selectSendVerifyEmailStatus(store.getState())
      ).toBe('SUCCEEDED');
    });

    it('fails when the API call rejects', async () => {
      const store = createTestStore();
      mockedApi.postAuthSendVerifyEmail.mockRejectedValue(new Error('boom'));

      store.dispatch(
        actions.sendVerifyEmailRequested({ email: 'user@example.com' })
      );
      await flushPromises();

      expect(
        sendVerifyEmailSelectors.selectSendVerifyEmailStatus(store.getState())
      ).toBe('FAILED');
    });
  });

  describe('verifyOtpRequested (trigger listener)', () => {
    it('logs in, succeeds, and triggers a cross-domain current-user profile fetch', async () => {
      const store = createTestStore();
      mockedApi.postAuthVerifyOtp.mockResolvedValue({
        data: { token: 'otp-token' },
      } as any);
      const profile = { id: 'profile-1' } as any;
      mockedApi.getCurrentProfile.mockResolvedValue({ data: profile } as any);

      store.dispatch(
        actions.verifyOtpRequested({
          email: 'user@example.com',
          code: '123456',
        })
      );
      await flushPromises();

      expect(store.getState().authentication.accessToken).toBe('otp-token');
      expect(store.getState().authentication.verifyOtpError).toBeNull();
      // The cross-domain fetchCurrentProfileRequested dispatched here is
      // guarded on selectAccessToken, which is already set by the time it
      // fires (loginSucceeded is dispatched earlier in the same
      // onQueryStarted), so the guarded fetch actually runs and succeeds.
      expect(store.getState().currentUser.profile).toEqual(profile);
      expect(selectFetchCurrentProfileStatus(store.getState())).toBe(
        'SUCCEEDED'
      );
    });

    it('sets EXPIRED when the OTP has expired', async () => {
      const store = createTestStore();
      mockedApi.postAuthVerifyOtp.mockRejectedValue(
        buildAxiosError(400, 'OTP_EXPIRED')
      );

      store.dispatch(
        actions.verifyOtpRequested({
          email: 'user@example.com',
          code: '123456',
        })
      );
      await flushPromises();

      expect(store.getState().authentication.verifyOtpError).toBe('EXPIRED');
      expect(store.getState().authentication.accessToken).toBeNull();
    });

    it('sets INVALID for any other error', async () => {
      const store = createTestStore();
      mockedApi.postAuthVerifyOtp.mockRejectedValue(new Error('boom'));

      store.dispatch(
        actions.verifyOtpRequested({
          email: 'user@example.com',
          code: '123456',
        })
      );
      await flushPromises();

      expect(store.getState().authentication.verifyOtpError).toBe('INVALID');
    });
  });

  describe('autologinRequested (trigger listener)', () => {
    it('logs in and stores the access token on success', async () => {
      const store = createTestStore();
      mockedApi.postAuthAutologin.mockResolvedValue({
        data: { token: 'autologin-token' },
      } as any);

      store.dispatch(actions.autologinRequested({ token: 'link-token' }));
      await flushPromises();

      expect(store.getState().authentication.accessToken).toBe(
        'autologin-token'
      );
      expect(localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN)).toBe(
        'autologin-token'
      );
      expect(autologinSelectors.selectAutologinStatus(store.getState())).toBe(
        'SUCCEEDED'
      );
      expect(mockedApi.postAuthAutologin).toHaveBeenCalledWith({
        token: 'link-token',
      });
    });

    it('fails without touching the access token when the token is invalid/expired/already used', async () => {
      const store = createTestStore();
      mockedApi.postAuthAutologin.mockRejectedValue(
        buildAxiosError(401, 'AUTOLOGIN_TOKEN_EXPIRED')
      );

      store.dispatch(actions.autologinRequested({ token: 'link-token' }));
      await flushPromises();

      expect(autologinSelectors.selectAutologinStatus(store.getState())).toBe(
        'FAILED'
      );
      expect(store.getState().authentication.accessToken).toBeNull();
      expect(localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN)).toBeNull();
    });
  });
});

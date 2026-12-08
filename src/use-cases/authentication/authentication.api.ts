import { Api } from '@/src/api';
import {
  getRetryAfterSeconds,
  isAccountRateLimit,
  isEmailAlreadyVerifiedError,
  isEmailUnverifiedError,
  isOtpExpiredError,
  isTokenExpiredError,
  isTooManyRequests,
} from '@/src/api/axiosErrors';
import {
  PostAuthSendVerifyEmailParams,
  PostAuthVerifyOtpParams,
} from '@/src/api/types';
import { STORAGE_KEYS } from '@/src/constants';
import { api } from '@/src/store/api/api.slice';
import { currentUserActions } from '@/src/use-cases/current-user';
import { purgeHelpGroupDrafts } from '@/src/use-cases/help-groups/help-groups.drafts';
import {
  LoginError,
  VerifyEmailTokenErrorType,
  VerifyOtpErrorType,
} from './authentication.adapters';
import { slice } from './authentication.slice';

const {
  loginSucceeded,
  loginFailed,
  loginRateLimited,
  logoutSucceeded,
  verifyEmailTokenFailed,
  verifyOtpFailed,
  verifyOtpSucceeded,
} = slice.actions;

/**
 * Fixed cache keys: each of this domain's `createRequestAdapter` fields was
 * a single global status — same reasoning as `profiles`/`events`.
 */
export const LOGIN_FIXED_CACHE_KEY = 'login';
export const LOGOUT_FIXED_CACHE_KEY = 'logout';
export const VERIFY_EMAIL_TOKEN_FIXED_CACHE_KEY = 'verifyEmailToken';
export const SEND_VERIFY_EMAIL_FIXED_CACHE_KEY = 'sendVerifyEmail';
export const VERIFY_OTP_FIXED_CACHE_KEY = 'verifyOtp';
export const AUTOLOGIN_FIXED_CACHE_KEY = 'autologin';

export const authenticationApi = api.injectEndpoints({
  endpoints: (builder) => ({
    /** Translates `loginRequestedSaga` + `loginSucceededSaga`. */
    login: builder.mutation<
      { accessToken: string },
      { email: string; password: string }
    >({
      queryFn: async ({ email, password }, { dispatch }) => {
        try {
          const response = await Api.postAuthLogin({
            email: email.toLowerCase(),
            password,
          });
          return { data: { accessToken: response.data.token } };
        } catch (error) {
          if (isTooManyRequests(error)) {
            dispatch(
              loginRateLimited({
                retryAfterSeconds: getRetryAfterSeconds(error),
                isAccountLimit: isAccountRateLimit(error),
              })
            );
            return { error: 'RATE_LIMIT' as LoginError };
          }
          const loginError: LoginError = isEmailUnverifiedError(error)
            ? 'UNVERIFIED_EMAIL'
            : 'INVALID_CREDENTIALS';
          return { error: loginError };
        }
      },
      onQueryStarted: async (_arg, { dispatch, queryFulfilled }) => {
        try {
          const { data } = await queryFulfilled;
          dispatch(loginSucceeded(data));
          localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, data.accessToken);
        } catch (rejection) {
          dispatch(
            loginFailed({
              error: (rejection as { error: LoginError }).error,
            })
          );
        }
      },
    }),
    /** Translates `logoutRequestedSaga` + `logoutSucceededSaga`. */
    logout: builder.mutation<void, void>({
      queryFn: async () => {
        // logout api call (none today — matches the original saga)
        return { data: undefined };
      },
      onQueryStarted: async (_arg, { dispatch, queryFulfilled }) => {
        try {
          await queryFulfilled;
          dispatch(logoutSucceeded());
          localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN);
          // Unpublished help groups texts are not kept for the next person
          purgeHelpGroupDrafts();
        } catch {
          // No real failure path today (matches the original saga).
        }
      },
    }),
    /** Translates `verifyEmailTokenSaga`. */
    verifyEmailToken: builder.mutation<void, { token: string }>({
      queryFn: async ({ token }) => {
        try {
          await Api.postAuthVerifyEmailToken({ token });
          return { data: undefined };
        } catch (error) {
          let errorType = VerifyEmailTokenErrorType.TOKEN_INVALID;
          if (isEmailAlreadyVerifiedError(error)) {
            errorType = VerifyEmailTokenErrorType.ALREADY_VERIFIED;
          } else if (isTokenExpiredError(error)) {
            errorType = VerifyEmailTokenErrorType.TOKEN_EXPIRED;
          }
          return { error: errorType };
        }
      },
      onQueryStarted: async (_arg, { dispatch, queryFulfilled }) => {
        try {
          await queryFulfilled;
        } catch (rejection) {
          dispatch(
            verifyEmailTokenFailed({
              error: (rejection as { error: VerifyEmailTokenErrorType }).error,
            })
          );
        }
      },
    }),
    /** Translates `sendVerifyEmailSaga`. */
    sendVerifyEmail: builder.mutation<void, PostAuthSendVerifyEmailParams>({
      queryFn: async (params) => {
        try {
          await Api.postAuthSendVerifyEmail(params);
          return { data: undefined };
        } catch (error) {
          return { error };
        }
      },
    }),
    /** Translates `verifyOtpSaga`. */
    verifyOtp: builder.mutation<
      { accessToken: string },
      PostAuthVerifyOtpParams
    >({
      queryFn: async (params) => {
        try {
          const response = await Api.postAuthVerifyOtp(params);
          return { data: { accessToken: response.data.token } };
        } catch (error) {
          const errorType = isOtpExpiredError(error)
            ? VerifyOtpErrorType.EXPIRED
            : VerifyOtpErrorType.INVALID;
          return { error: errorType };
        }
      },
      onQueryStarted: async (_arg, { dispatch, queryFulfilled }) => {
        try {
          const { data } = await queryFulfilled;
          dispatch(loginSucceeded(data));
          localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, data.accessToken);
          dispatch(verifyOtpSucceeded());
          dispatch(currentUserActions.fetchCurrentProfileRequested());
        } catch (rejection) {
          dispatch(
            verifyOtpFailed({
              error: (rejection as { error: VerifyOtpErrorType }).error,
            })
          );
        }
      },
    }),
    /**
     * Exchanges the one-time autologin token from a new message notification
     * email link for a session. Strictly scoped to that link — on failure
     * (invalid/expired/already consumed token), the caller falls back to the
     * normal `/login` redirect, so no dedicated error state is tracked here.
     */
    autologin: builder.mutation<{ accessToken: string }, { token: string }>({
      queryFn: async ({ token }) => {
        try {
          const response = await Api.postAuthAutologin({ token });
          return { data: { accessToken: response.data.token } };
        } catch (error) {
          return { error };
        }
      },
      onQueryStarted: async (_arg, { dispatch, queryFulfilled }) => {
        try {
          const { data } = await queryFulfilled;
          dispatch(loginSucceeded(data));
          localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, data.accessToken);
        } catch {
          // No dedicated failure state: the caller falls back to the
          // normal unauthenticated flow (redirect to `/login`).
        }
      },
    }),
  }),
});

export const {
  useLoginMutation,
  useLogoutMutation,
  useVerifyEmailTokenMutation,
  useSendVerifyEmailMutation,
  useVerifyOtpMutation,
  useAutologinMutation,
} = authenticationApi;

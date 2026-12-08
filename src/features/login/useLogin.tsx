import { useRouter } from 'next/router';
import React, { ReactNode, useEffect, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import {
  selectIsLoginBlockedForAccount,
  selectLoginError,
  selectLoginRetryAfterSeconds,
} from '@/src/use-cases/authentication';
import { selectCurrentUser } from '@/src/use-cases/current-user';
import { getDefaultUrl } from '@/src/utils/Redirects';
import { SendVerifyEmailButton } from '../../components/verify-email/SendVerifyEmailButton';
import { StyledErrorMessage } from '../forms/FormFooter/FormFooter.styles';

export const RESET_UNBLOCKS_LOGIN_MESSAGE =
  'Vous avez oublié votre mot de passe ? Le réinitialiser débloque la connexion tout de suite.';

/** The real delay, rounded up to the minute; 1 minute when unknown */
export function getRateLimitErrorMessage(retryAfterSeconds: number | null) {
  const minutes = Math.max(1, Math.ceil((retryAfterSeconds ?? 60) / 60));
  return `Trop de tentatives. Veuillez réessayer dans ${minutes} minute${
    minutes > 1 ? 's' : ''
  }.`;
}

export function useLogin() {
  const user = useSelector(selectCurrentUser);
  const {
    replace,
    query: { requestedPath },
  } = useRouter();

  const [email, setEmail] = useState<string | undefined>(undefined);

  const loginError = useSelector(selectLoginError);
  const retryAfterSeconds = useSelector(selectLoginRetryAfterSeconds);
  const isBlockedForAccount = useSelector(selectIsLoginBlockedForAccount);

  const rateLimitErrorMessage = getRateLimitErrorMessage(retryAfterSeconds);

  const loginErrorMessage: ReactNode | undefined = useMemo<
    ReactNode | undefined
  >(() => {
    if (!loginError) {
      return;
    }

    if (loginError === 'RATE_LIMIT') {
      // Only a reset lifts the per-account block, not the per-IP limit
      return isBlockedForAccount
        ? `${rateLimitErrorMessage}\n${RESET_UNBLOCKS_LOGIN_MESSAGE}`
        : rateLimitErrorMessage;
    }
    if (loginError === 'UNVERIFIED_EMAIL') {
      return (
        <>
          <StyledErrorMessage>
            Votre adresse email n&apos;a pas été vérifiée. Veuillez consulter
            votre boîte mail et cliquer sur le lien de vérification.
          </StyledErrorMessage>
          <SendVerifyEmailButton email={email} />
        </>
      );
    }

    if (loginError === 'INVALID_CREDENTIALS') {
      return 'Erreur de connexion. Identifiant ou mot de passe invalide.';
    }

    return 'Une erreur est survenue';
  }, [email, loginError, rateLimitErrorMessage, isBlockedForAccount]);

  useEffect(() => {
    let finalPath: string | undefined;

    if (Array.isArray(requestedPath)) {
      [finalPath] = requestedPath;
    } else {
      finalPath = requestedPath;
    }

    // Si le path contient un paramètre de route dynamique [alertId]
    if (finalPath && finalPath.includes('[alertId]')) {
      // Extraire l'ID de l'alerte depuis l'URL courante ou d'autres sources
      // Exemple: si on a accès à l'ID réel de l'alerte via un autre moyen
      const alertId = new URLSearchParams(window.location.search).get(
        'alertId'
      );
      if (alertId) {
        // Remplacer [alertId] par la valeur réelle
        finalPath = finalPath.replace('[alertId]', alertId);
      }
    }
    if (user && user.isEmailVerified) {
      // Ajout d'un délai court pour s'assurer que la redirection fonctionne correctement
      setTimeout(() => {
        replace(finalPath || getDefaultUrl(user.role));
      }, 100);
    }
  }, [replace, requestedPath, user]);

  return {
    rateLimitErrorMessage,
    loginErrorMessage,
    setEmail: (value: string) => {
      setEmail(value);
    },
  };
}

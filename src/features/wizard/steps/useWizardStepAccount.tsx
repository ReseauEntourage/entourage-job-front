import React, { useCallback, useEffect, useMemo, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Card } from '@/src/components/ui';
import {
  FormWithValidation,
  FormWithValidationRef,
} from '@/src/features/forms/FormWithValidation';
import {
  getLoadedPasswordPolicy,
  getPasswordPolicyErrorMessage,
  isPasswordPolicyError,
} from '@/src/features/password-policy';
import { RegistrationFlow } from '@/src/features/registration/flows/flows.types';
import { formRegistrationAccount } from '@/src/features/registration/forms/formRegistrationAccount';
import { WizardStep } from '@/src/features/wizard/shell/wizard.types';
import { useStepFormSubmit } from '@/src/features/wizard/useStepFormSubmit';
import {
  registrationActions,
  selectCompatibleProfilesCount,
  selectRegistrationData,
  selectRegistrationSelectedFlow,
  CREATE_USER_FIXED_CACHE_KEY,
  useCreateUserMutation,
} from '@/src/use-cases/registration';

export function useWizardStepAccount() {
  const dispatch = useDispatch();
  const data = useSelector(selectRegistrationData);
  const selectedFlow = useSelector(selectRegistrationSelectedFlow);
  const compatibleProfilesCount = useSelector(selectCompatibleProfilesCount);
  const formRef = useRef<FormWithValidationRef>(null);

  // Only observes the mutation — it's actually triggered by
  // `registration.listeners.ts`'s `createUserRequested` listener, via the
  // shared `fixedCacheKey` (RTK Query's pattern for this split).
  const [, { isError, error }] = useCreateUserMutation({
    fixedCacheKey: CREATE_USER_FIXED_CACHE_KEY,
  });

  useEffect(() => {
    if (isError && error === 'DUPLICATE_EMAIL') {
      formRef.current?.setFieldError(
        'email',
        'Cette adresse email est déjà utilisée,'
      );
    }
    if (isError && isPasswordPolicyError(error)) {
      formRef.current?.setFieldError(
        'password',
        getPasswordPolicyErrorMessage(error, getLoadedPasswordPolicy())
      );
    }
  }, [isError, error]);

  // password reste dans state.data (nécessaire à registration.saga.ts pour
  // POST /users/registration) mais ne doit pas repeupler le champ visible du
  // formulaire au retour sur cette étape.
  const prefillableData = useMemo(() => {
    if (!data) {
      return {};
    }
    const { password, ...rest } = data as Record<string, unknown>;
    return rest;
  }, [data]);

  const description = useMemo(() => {
    if (compatibleProfilesCount !== null && compatibleProfilesCount > 0) {
      if (selectedFlow === RegistrationFlow.CANDIDATE) {
        return `Vos ${compatibleProfilesCount} coachs vous attendent. Créez votre compte pour pouvoir leur écrire.`;
      }
      if (selectedFlow === RegistrationFlow.COACH) {
        return `${compatibleProfilesCount} personne${
          compatibleProfilesCount > 1 ? 's' : ''
        } pourrai${
          compatibleProfilesCount > 1 ? 'ent' : 't'
        } bénéficier de votre coup de pouce. Créez votre compte pour commencer à le${
          compatibleProfilesCount > 1 ? 's' : ''
        } soutenir.`;
      }
    }
    if (selectedFlow === RegistrationFlow.CANDIDATE) {
      return `Créez votre compte pour pouvoir écrire à vos coachs et bénéficier de leur soutien.`;
    }
    if (selectedFlow === RegistrationFlow.COACH) {
      return `Créez votre compte pour pouvoir soutenir les personnes qui en ont besoin.`;
    }
  }, [selectedFlow, compatibleProfilesCount]);

  const handleFormSubmit = useCallback(
    async (fields: Record<string, unknown>) => {
      const { acceptCGU, confirmPassword, ...registrationFields } = fields as {
        acceptCGU: boolean;
        confirmPassword: string;
        [key: string]: unknown;
      };

      dispatch(registrationActions.setRegistrationIsEnded(true));
      dispatch(
        registrationActions.moveForwardInRegistration({
          data: registrationFields as any,
        })
      );
      dispatch(registrationActions.createUserRequested());
    },
    [dispatch]
  );

  const step: WizardStep = {
    id: 'account',
    summary: { title: 'Mon compte', duration: '~2 minutes' },
    hideGenericStepHeader: undefined,
    title: 'Créez votre compte Entourage Pro',
    description,
    content: (
      <Card title="Vos informations">
        <FormWithValidation
          formSchema={formRegistrationAccount}
          defaultValues={prefillableData as any}
          onSubmit={handleFormSubmit}
          noFooter
          innerRef={formRef}
        />
      </Card>
    ),
    onSubmit: useStepFormSubmit(formRef),
    section: 'inscription',
  };

  return { step };
}

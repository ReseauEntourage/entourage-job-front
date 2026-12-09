import React, { useCallback, useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Api } from '@/src/api';
import { OrganizationDto } from '@/src/api/types';
import { DEPARTMENTS } from '@/src/constants/departements';
import {
  FormWithValidation,
  FormWithValidationRef,
} from '@/src/features/forms/FormWithValidation';
import {
  getLoadedPasswordPolicy,
  getPasswordPolicyErrorMessage,
  isPasswordPolicyError,
} from '@/src/features/password-policy';
import {
  formRegistrationRefererAccount,
  CREATE_NEW_ORGANIZATION_VALUE,
} from '@/src/features/registration/forms/formRegistrationRefererAccount';
import { WizardStep } from '@/src/features/wizard/shell/wizard.types';
import { useStepFormSubmit } from '@/src/features/wizard/useStepFormSubmit';
import { notificationsActions } from '@/src/use-cases/notifications';
import {
  registrationActions,
  selectRegistrationData,
  CREATE_USER_FIXED_CACHE_KEY,
  useCreateUserMutation,
} from '@/src/use-cases/registration';

export function useWizardStepRefererAccount() {
  const dispatch = useDispatch();
  const data = useSelector(selectRegistrationData);
  const formRef = useRef<FormWithValidationRef>(null);
  // Organization created by a previous submission. The form still holds the
  // "create a new organization" option, so a retry after a failed signup
  // (e.g. duplicate email) must reuse it instead of creating a second one.
  const createdOrganizationRef = useRef<{
    name: string;
    option: { value: string; label: string };
  } | null>(null);

  // Only observes the mutation — it's actually triggered by
  // `registration.listeners.ts`'s `createUserRequested` listener, via the
  // shared `fixedCacheKey`.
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

  const handleFormSubmit = useCallback(
    async (fields: Record<string, unknown>) => {
      const typedFields = fields as {
        organizationId: { value: string; label: string };
        nameOrganization?: string;
        department: { value: string };
        firstName: string;
        lastName: string;
        phone: string;
        email: string;
        acceptCGU: boolean;
        confirmPassword: string;
        [key: string]: unknown;
      };

      // Handle organization creation if needed
      if (typedFields.organizationId?.value === CREATE_NEW_ORGANIZATION_VALUE) {
        const { nameOrganization } = typedFields;
        const alreadyCreated = createdOrganizationRef.current;
        const organizationFields = {
          name: nameOrganization ?? '',
          zone: DEPARTMENTS.find(
            (d) => d.name === typedFields.department?.value
          )?.zone,
          referentFirstName: typedFields.firstName,
          referentLastName: typedFields.lastName,
          referentPhone: typedFields.phone,
          referentMail: typedFields.email,
        };

        try {
          if (
            alreadyCreated &&
            alreadyCreated.name === organizationFields.name
          ) {
            typedFields.organizationId = alreadyCreated.option;
          } else {
            const {
              data: { id: newOrgId, name: newOrgName },
            } = await Api.postOrganization(
              organizationFields as OrganizationDto
            );
            const option = { label: newOrgName as string, value: newOrgId };
            createdOrganizationRef.current = {
              name: organizationFields.name,
              option,
            };
            typedFields.organizationId = option;
          }
        } catch {
          dispatch(
            notificationsActions.addNotification({
              type: 'danger',
              message:
                "Une erreur s'est produite lors de la création de l'association",
            })
          );
          return;
        }
      }

      const {
        acceptCGU,
        confirmPassword,
        nameOrganization,
        ...registrationFields
      } = typedFields;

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
    id: 'referer-account',
    summary: { title: 'Mon compte', duration: '~3 minutes' },
    hideGenericStepHeader: undefined,
    title: 'Créez votre compte Entourage Pro',
    description:
      'Renseignez vos coordonnées et votre association pour finaliser votre inscription.',
    content: (
      <FormWithValidation
        formSchema={formRegistrationRefererAccount}
        defaultValues={(data as any) || {}}
        onSubmit={handleFormSubmit}
        noFooter
        innerRef={formRef}
      />
    ),
    onSubmit: useStepFormSubmit(formRef),
    section: 'inscription',
  };

  return { step };
}

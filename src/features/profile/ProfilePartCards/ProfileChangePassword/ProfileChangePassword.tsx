import React from 'react';
import { useDispatch } from 'react-redux';
import { Api } from '@/src/api';
import { isUnauthorizedError } from '@/src/api/axiosErrors';
import { FormWithValidation } from '@/src/features/forms/FormWithValidation';
import { formChangePassword } from '@/src/features/forms/schemas/formChangePassword';
import { showPasswordPolicyApiError } from '@/src/features/password-policy';
import { useResetForm } from '@/src/hooks/utils';
import { notificationsActions } from '@/src/use-cases/notifications';
import { ProfilePartCard } from '../Card/Card/Card';

export const ProfileChangePassword = () => {
  const [form, resetForm] = useResetForm();

  const dispatch = useDispatch();
  return (
    <ProfilePartCard
      title="Votre mot de passe"
      isCompleted
      isDefaultOpen={false}
    >
      <FormWithValidation
        innerRef={form}
        submitText="Modifier"
        submitBtnVariant="secondary"
        formSchema={formChangePassword}
        onSubmit={async ({ newPassword, oldPassword }, setError) => {
          try {
            await Api.putUserChangePwd({
              newPassword,
              oldPassword,
            });
            dispatch(
              notificationsActions.addNotification({
                type: 'success',
                message: 'Nouveau mot de passe enregistré',
              })
            );
            resetForm();
            setError('');
          } catch (err) {
            if (
              showPasswordPolicyApiError(err, (message) =>
                form.current?.setFieldError('newPassword', message)
              )
            ) {
              setError('');
              return;
            }
            console.error(err);
            setError(
              isUnauthorizedError(err)
                ? "L'ancien mot de passe n'est pas valide"
                : 'Une erreur est survenue'
            );
          }
        }}
      />
    </ProfilePartCard>
  );
};

import React, { useState } from 'react';
import { useDispatch } from 'react-redux';

import { Api } from '@/src/api';
import { isUnauthorizedError } from '@/src/api/axiosErrors';
import { Card } from '@/src/components/ui';
import { FormWithValidation } from '@/src/features/forms/FormWithValidation';
import { formChangePassword } from '@/src/features/forms/schemas/formChangePassword';
import { showPasswordPolicyApiError } from '@/src/features/password-policy';
import { useResetForm } from '@/src/hooks/utils';
import { notificationsActions } from '@/src/use-cases/notifications';
export const ChangePasswordCard = () => {
  const [form, resetForm] = useResetForm();

  const [loadingPassword, setLoadingPassword] = useState(false);
  const dispatch = useDispatch();
  return (
    <Card
      title="Modification du mot de passe"
      isLoading={loadingPassword}
      isMobileClosable
    >
      <FormWithValidation
        innerRef={form}
        submitText="Modifier"
        formSchema={formChangePassword}
        onSubmit={async ({ newPassword, oldPassword }, setError) => {
          setLoadingPassword(true);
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
            setLoadingPassword(false);
          } catch (err) {
            setLoadingPassword(false);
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
    </Card>
  );
};

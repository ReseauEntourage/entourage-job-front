import { FormSchema } from '../FormSchema';

export const formResetPassword: FormSchema<{
  newPassword: string;
  confirmPassword: string;
}> = {
  id: 'form-reset-pwd',
  fields: [
    {
      id: 'newPassword',
      name: 'newPassword',
      type: 'password',
      component: 'text-input',
      title: 'Nouveau mot de passe*',
      placeholder: 'Entrez votre nouveau mot de passe',
      isRequired: true,
      showLabel: true,
      passwordPolicy: true,
    },
    {
      id: 'confirmPassword',
      name: 'confirmPassword',
      type: 'password',
      component: 'text-input',
      title: 'Confirmation du mot de passe*',
      placeholder: 'Confirmez votre nouveau mot de passe',
      isRequired: true,
      showLabel: true,
      rules: [
        {
          method: (fieldValue, fieldValues) => {
            return fieldValues.newPassword === fieldValue;
          },
          message: 'Les deux mots de passe ne correspondent pas',
        },
      ],
    },
  ],
};

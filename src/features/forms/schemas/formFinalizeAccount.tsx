import { FormSchema } from '../FormSchema';

export const formFinalizeAccount: FormSchema<{
  setPassword: string;
  confirmPassword: string;
}> = {
  id: 'form-finalize-account',
  fields: [
    {
      id: 'setPassword',
      name: 'setPassword',
      type: 'password',
      component: 'text-input',
      title: 'Mot de passe',
      placeholder: 'Entrez votre mot de passe',
      isRequired: true,
      showLabel: true,
      passwordPolicy: true,
    },
    {
      id: 'confirmPassword',
      name: 'confirmPassword',
      type: 'password',
      component: 'text-input',
      title: 'Confirmation du mot de passe',
      placeholder: 'Entrez votre mot de passe',
      isRequired: true,
      showLabel: true,
      rules: [
        {
          method: (fieldValue, fieldValues) =>
            fieldValues.setPassword === fieldValue,
          message: 'Les deux mots de passe ne correspondent pas',
        },
      ],
    },
  ],
};

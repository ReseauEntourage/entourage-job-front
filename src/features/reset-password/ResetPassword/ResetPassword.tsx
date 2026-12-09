import { useRouter } from 'next/router';
import React from 'react';
import { Api } from '@/src/api';
import { Layout } from '@/src/components/layouts/Layout';
import { Button, Section, Text } from '@/src/components/ui';
import { Card } from '@/src/components/ui/Cards/Card';
import { LucidIcon } from '@/src/components/ui/Icons/LucidIcon';
import { COLORS } from '@/src/constants/styles';
import { FormWithValidation } from '@/src/features/forms/FormWithValidation';
import { formResetPassword } from '@/src/features/forms/schemas/formResetPassword';
import { showPasswordPolicyApiError } from '@/src/features/password-policy';
import { useResetForm } from '@/src/hooks/utils';
import {
  StyledResetPasswordButtonContainer,
  StyledResetPasswordContainer,
} from './ResetPassword.styles';

export interface ResetPasswordProps {
  valid: boolean;
  id: string;
  token: string;
  isCreation: boolean;
}

export const ResetPassword = ({
  valid,
  id,
  token,
  isCreation = false,
}: ResetPasswordProps) => {
  const { push } = useRouter();
  const [form] = useResetForm();
  return (
    <Layout
      title={`${
        isCreation ? 'Création' : 'Réinitialisation'
      } de mot de passe - Entourage Pro`}
    >
      <Section size="large" style="muted">
        <StyledResetPasswordContainer>
          {valid ? (
            <Card
              title={`${
                isCreation ? 'Création' : 'Réinitialisation'
              } de mot de passe`}
            >
              <FormWithValidation
                innerRef={form}
                formSchema={formResetPassword}
                onSubmit={async (
                  { newPassword, confirmPassword },
                  setError
                ) => {
                  try {
                    await Api.postResetUserToken(id, token, {
                      newPassword,
                      confirmPassword,
                    });
                    push(`/reset/success?isCreation=${isCreation}`);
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
                    setError('Une erreur est survenue');
                  }
                }}
              />
            </Card>
          ) : (
            <>
              <LucidIcon name="X" size={100} color={COLORS.primaryBlue} />
              <Text size="large">
                Ce lien ne semble pas valide. Veuillez contacter l&apos;équipe
                Entourage Pro.
              </Text>
              <StyledResetPasswordButtonContainer>
                <Button
                  variant="primary"
                  rounded
                  onClick={async () => {
                    await push('/');
                  }}
                >
                  Retourner à l&apos;accueil
                </Button>
              </StyledResetPasswordButtonContainer>
            </>
          )}
        </StyledResetPasswordContainer>
      </Section>
    </Layout>
  );
};

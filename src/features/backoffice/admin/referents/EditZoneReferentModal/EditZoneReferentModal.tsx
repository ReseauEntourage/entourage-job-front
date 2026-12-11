import React, { useCallback, useState } from 'react';
import { useDispatch } from 'react-redux';
import { isEmail } from 'validator';
import { ZoneReferentAdmin, ZoneReferentLine } from '@/src/api/types';
import { Alert, Button, Text } from '@/src/components/ui';
import { AlertType } from '@/src/components/ui/Alert/Alert.types';
import { LucidIcon } from '@/src/components/ui/Icons/LucidIcon';
import { ImgUserProfile } from '@/src/components/ui/Images';
import { SelectAsync } from '@/src/components/ui/Inputs/Selects/SelectAsync';
import { TextInput } from '@/src/components/ui/Inputs/TextInput';
import { Spinner } from '@/src/components/ui/Spinner';
import { COLORS } from '@/src/constants/styles';
import { FilterConstant } from '@/src/constants/utils';
import { getInitialFontSize } from '@/src/features/backoffice/StaffContactCard/StaffContactPicture';
import { useModalContext } from '@/src/features/modals/Modal';
import { ModalGeneric } from '@/src/features/modals/Modal/ModalGeneric';
import { notificationsActions } from '@/src/use-cases/notifications';
import {
  useLazySearchZoneReferentAdminsQuery,
  useUpdateZoneReferentMutation,
  ZoneReferentSaveError,
} from '@/src/use-cases/zone-referents';
import { ZoneReferentStatusBadge } from '../ZoneReferentLine';
import {
  formatLineTitle,
  getAssignmentsLabel,
  getInitials,
  getLineMembersLabel,
  getReferentName,
} from '../referents.utils';
import {
  StyledAdminOption,
  StyledEditZoneReferentForm,
  StyledField,
  StyledFooter,
  StyledPendingStatus,
} from './EditZoneReferentModal.styles';

const REFERENT_ERROR =
  'Choisissez un compte admin : une ligne ne peut pas rester sans référent.';

interface EditZoneReferentModalProps {
  line: ZoneReferentLine;
  // Every line of the page, to recall what each admin already holds
  lines: ZoneReferentLine[];
}

type AdminOption = FilterConstant<string>;

const AdminOptionLabel = ({
  admin,
  lines,
}: {
  admin: Pick<
    ZoneReferentAdmin,
    'id' | 'firstName' | 'lastName' | 'hasPicture'
  >;
  lines: ZoneReferentLine[];
}) => (
  <StyledAdminOption>
    <ImgUserProfile
      user={{ id: admin.id, firstName: admin.firstName }}
      hasPicture={admin.hasPicture}
      size={36}
      bgColor={COLORS.darkTeal}
      initials={getInitials(admin.firstName, admin.lastName)}
      initialFontSize={getInitialFontSize(36)}
    />
    <div>
      <Text weight="semibold">
        {[admin.firstName, admin.lastName].filter(Boolean).join(' ')}
      </Text>
      <Text size="small" color="darkGray">
        {getAssignmentsLabel(admin.id, lines)}
      </Text>
    </div>
  </StyledAdminOption>
);

/** Edition of a line: the referent (an admin account) and the contact email. */
export function EditZoneReferentModal({
  line,
  lines,
}: EditZoneReferentModalProps) {
  const dispatch = useDispatch();
  const { onClose } = useModalContext();
  const [searchAdmins] = useLazySearchZoneReferentAdminsQuery();
  const [updateZoneReferent, { isLoading }] = useUpdateZoneReferentMutation();

  const [referent, setReferent] = useState<AdminOption | null>(
    line.referent.userId
      ? {
          value: line.referent.userId,
          label: (
            <AdminOptionLabel
              admin={{
                id: line.referent.userId,
                firstName: line.referent.firstName,
                lastName: line.referent.lastName ?? '',
                hasPicture: line.referent.hasPicture,
              }}
              lines={lines}
            />
          ),
        }
      : null
  );
  const [contactEmail, setContactEmail] = useState(line.contactEmail);
  const [errors, setErrors] = useState<{ referent?: string; email?: string }>(
    {}
  );
  const [refused, setRefused] = useState(false);

  const loadOptions = useCallback(
    (callback: (options: AdminOption[]) => void, inputValue: string) => {
      searchAdmins(inputValue)
        .unwrap()
        .then((admins) =>
          callback(
            admins.map((admin) => ({
              value: admin.id,
              label: <AdminOptionLabel admin={admin} lines={lines} />,
            }))
          )
        )
        .catch(() => callback([]));
    },
    [lines, searchAdmins]
  );

  const emailError = `Saisissez une adresse email valide, par exemple ${
    line.contactEmail || 'contact@entourage-pro.fr'
  }. Ce champ ne peut pas être vide.`;

  // Editing a field hides the refusal until the next save
  const onReferentChange = (option: AdminOption | null) => {
    setReferent(option);
    setRefused(false);
  };
  const onContactEmailChange = (value: string) => {
    setContactEmail(value);
    setRefused(false);
  };

  const validate = () => {
    const nextErrors: typeof errors = {};
    if (!referent) {
      nextErrors.referent = REFERENT_ERROR;
    }
    // Same rule as @IsEmail on the back
    if (!isEmail(contactEmail.trim())) {
      nextErrors.email = emailError;
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const onSubmit = async () => {
    if (!validate() || !referent) {
      setRefused(true);
      return;
    }
    setRefused(false);
    const result = await updateZoneReferent({
      zone: line.zone,
      group: line.group,
      dto: { userId: referent.value, contactEmail: contactEmail.trim() },
    });
    if ('error' in result && result.error) {
      setRefused(true);
      if (result.error === ZoneReferentSaveError.INVALID_EMAIL) {
        setErrors({ email: emailError });
        return;
      }
      if (result.error === ZoneReferentSaveError.INVALID_REFERENT) {
        setErrors({ referent: REFERENT_ERROR });
        return;
      }
      dispatch(
        notificationsActions.addNotification({
          type: 'danger',
          message: "Une erreur s'est produite lors de l'enregistrement",
        })
      );
      return;
    }
    dispatch(
      notificationsActions.addNotification({
        type: 'success',
        message: `Le référent ${formatLineTitle(line)} a bien été enregistré`,
      })
    );
    onClose?.();
  };

  return (
    <ModalGeneric
      title="Modifier le référent"
      description={formatLineTitle(line)}
      align="left"
      ariaLabel={`Modifier le référent ${formatLineTitle(line)}`}
      footerLayout="end"
      footer={
        <StyledFooter>
          <Button variant="default" rounded onClick={() => onClose?.()}>
            Annuler
          </Button>
          <Button
            variant="primary"
            rounded
            disabled={isLoading}
            onClick={onSubmit}
            dataTestId="zone-referent-save"
            prependIcon={isLoading ? <Spinner size={16} /> : undefined}
          >
            Enregistrer
          </Button>
        </StyledFooter>
      }
    >
      <StyledEditZoneReferentForm>
        {refused && (
          <Alert
            type={AlertType.Error}
            variant="outlined"
            alignTop
            icon={
              <LucidIcon
                name="TriangleExclamationPoint"
                color={COLORS.darkOrange}
              />
            }
            dataTestId="zone-referent-refused"
          >
            <Text size="small" color="darkOrange">
              <strong>L&apos;enregistrement a été refusé.</strong> Le référent
              et l&apos;email de contact précédents restent en place. Corrigez
              les champs signalés puis enregistrez à nouveau.
            </Text>
          </Alert>
        )}

        {line.status === 'pending' && !refused && (
          <StyledPendingStatus>
            <ZoneReferentStatusBadge status={line.status} />
            <Text size="small" color="darkGray">
              Cette ligne reprend la configuration d&apos;origine.
            </Text>
          </StyledPendingStatus>
        )}

        <StyledField>
          <SelectAsync<AdminOption>
            id="zone-referent-admin"
            name="zone-referent-admin"
            title="Référent"
            showLabel
            placeholder={getReferentName(line) || 'Rechercher un compte admin'}
            value={referent as AdminOption}
            onChange={onReferentChange}
            loadOptions={loadOptions}
            noOptionsMessage={(search) =>
              search
                ? `Aucun compte admin ne correspond à « ${search} ». Les coachs, candidats, prescripteurs et entreprises ne peuvent pas être référents.`
                : 'Tapez un nom ou un email'
            }
            error={
              errors.referent
                ? { type: 'validate', message: errors.referent }
                : undefined
            }
          />
          <Text size="small" color="darkGray">
            Seuls les comptes administrateurs sont proposés. Une même personne
            peut être référente de plusieurs zones et profils.
          </Text>
        </StyledField>

        <TextInput
          id="zone-referent-contact-email"
          name="zone-referent-contact-email"
          title="Email de contact"
          showLabel
          type="email"
          value={contactEmail}
          onChange={onContactEmailChange}
          noMarginBottom
          hint={`L'adresse que voient ${getLineMembersLabel(
            line
          )} pour contacter leur référent. Elle ne change pas quand vous changez de référent.`}
          error={
            errors.email
              ? { type: 'validate', message: errors.email }
              : undefined
          }
        />

        <Alert
          type={AlertType.Info}
          variant="outlined"
          alignTop
          icon={<LucidIcon name="Info" color={COLORS.teal} />}
        >
          <Text size="small" color="teal">
            L&apos;enregistrement s&apos;applique tout de suite à{' '}
            {getLineMembersLabel(line).replace(/^les /, 'tous les ')} : espace
            perso, onboarding, mails, messages staff, assistant IA et Slack. Les
            messages déjà envoyés ne changent pas.
          </Text>
        </Alert>
      </StyledEditZoneReferentForm>
    </ModalGeneric>
  );
}

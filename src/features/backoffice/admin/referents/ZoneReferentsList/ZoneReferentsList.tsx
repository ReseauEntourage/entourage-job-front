import React, { useMemo, type JSX } from 'react';
import { ZoneReferentLine } from '@/src/api/types';
import { Alert, Breadcrumb, Text } from '@/src/components/ui';
import { AlertType } from '@/src/components/ui/Alert/Alert.types';
import { H1, H4 } from '@/src/components/ui/Headings';
import { LucidIcon } from '@/src/components/ui/Icons/LucidIcon';
import { Spinner } from '@/src/components/ui/Spinner';
import { Table, Th } from '@/src/components/ui/Table';
import { COLORS } from '@/src/constants/styles';
import { openModal } from '@/src/features/modals/Modal';
import { useIsDesktop } from '@/src/hooks/utils';
import { useGetZoneReferentsQuery } from '@/src/use-cases/zone-referents';
import { EditZoneReferentModal } from '../EditZoneReferentModal';
import {
  ZoneReferentLineDesktop,
  ZoneReferentLineMobile,
} from '../ZoneReferentLine';
import {
  countPendingLines,
  formatZoneStatus,
  getZoneLabel,
  groupLinesByZone,
  ZONE_REFERENT_LINES_COUNT,
} from '../referents.utils';
import {
  StyledZoneCard,
  StyledZoneCardHeader,
  StyledZoneReferentsHeader,
  StyledZoneReferentsPage,
  StyledZoneTable,
} from './ZoneReferentsList.styles';

const INTRO =
  "Pour chaque zone et chaque profil, le référent est le contact que les membres voient dans leur espace et pendant l'onboarding. Il signe les mails, répond aux messages staff et est tagué sur Slack. Un changement s'applique immédiatement à tous les membres concernés.";

const PendingBanner = ({ pending }: { pending: number }) => {
  if (pending === 0) {
    return (
      <Alert
        type={AlertType.Success}
        icon={<LucidIcon name="Check" color={COLORS.mediumGreen} size={20} />}
        dataTestId="zone-referents-banner"
      >
        <Text color="mediumGreen">
          <strong>
            Les {ZONE_REFERENT_LINES_COUNT} lignes sont confirmées.
          </strong>{' '}
          Chaque zone et chaque profil a un référent admin et un email de
          contact enregistrés.
        </Text>
      </Alert>
    );
  }
  return (
    <Alert
      type={AlertType.Warning}
      variant="outlined"
      alignTop
      icon={
        <LucidIcon
          name="TriangleExclamationPoint"
          color={COLORS.amber}
          size={20}
        />
      }
      dataTestId="zone-referents-banner"
    >
      <Text color="amber">
        <strong>
          {pending} {pending > 1 ? 'lignes' : 'ligne'} sur{' '}
          {ZONE_REFERENT_LINES_COUNT} à confirmer.
        </strong>{' '}
        Elles reprennent la configuration en place avant la mise en service :
        vérifiez le référent et l&apos;email de contact, puis enregistrez.
      </Text>
    </Alert>
  );
};

/** The « Référents » back office page: one card per zone, one line per profile. */
export function ZoneReferentsList() {
  const isDesktop = useIsDesktop();
  const { data: lines, isLoading, isError } = useGetZoneReferentsQuery();

  const zones = useMemo(() => groupLinesByZone(lines ?? []), [lines]);

  const onEdit = (line: ZoneReferentLine) =>
    openModal(<EditZoneReferentModal line={line} lines={lines ?? []} />);

  const columns = useMemo<JSX.Element[]>(
    () => [
      <Th key="group">Profil</Th>,
      <Th key="referent">Référent</Th>,
      <Th key="email">Email de contact</Th>,
      <Th key="update">Dernière modification</Th>,
      <Th key="status">Statut</Th>,
      <Th key="actions">{''}</Th>,
    ],
    []
  );

  return (
    <StyledZoneReferentsPage>
      <StyledZoneReferentsHeader>
        <Breadcrumb
          items={[
            { label: 'Administration', href: '/backoffice/admin/membres' },
            { label: 'Les référents' },
          ]}
        />
        <H1 title="Référents" noMarginBottom />
        <Text color="darkGray">{INTRO}</Text>
      </StyledZoneReferentsHeader>

      {isLoading && <Spinner />}
      {isError && (
        <Alert type={AlertType.Error} variant="outlined">
          <Text color="darkOrange">
            Les référents n&apos;ont pas pu être chargés. Rechargez la page.
          </Text>
        </Alert>
      )}

      {lines && (
        <>
          <PendingBanner pending={countPendingLines(lines)} />
          {zones.map(({ zone, lines: zoneLines }) => (
            <StyledZoneCard key={zone} data-testid={`zone-referents-${zone}`}>
              <StyledZoneCardHeader>
                <H4 title={getZoneLabel(zone)} />
                <Text size="small" color="darkGray">
                  {formatZoneStatus(zoneLines)}
                </Text>
              </StyledZoneCardHeader>
              {isDesktop ? (
                <StyledZoneTable>
                  <Table
                    columns={columns}
                    body={zoneLines.map((line) => (
                      <ZoneReferentLineDesktop
                        key={`${line.zone}-${line.group}`}
                        line={line}
                        onEdit={onEdit}
                      />
                    ))}
                  />
                </StyledZoneTable>
              ) : (
                zoneLines.map((line) => (
                  <ZoneReferentLineMobile
                    key={`${line.zone}-${line.group}`}
                    line={line}
                    onEdit={onEdit}
                  />
                ))
              )}
            </StyledZoneCard>
          ))}
        </>
      )}
    </StyledZoneReferentsPage>
  );
}

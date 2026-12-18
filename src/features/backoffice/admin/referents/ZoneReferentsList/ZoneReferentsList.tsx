import React, { useMemo, type JSX } from 'react';
import { ZoneReferentLine } from '@/src/api/types';
import { Alert, Breadcrumb, Text } from '@/src/components/ui';
import { AlertType } from '@/src/components/ui/Alert/Alert.types';
import { H1, H4 } from '@/src/components/ui/Headings';
import { Spinner } from '@/src/components/ui/Spinner';
import { Table, Th } from '@/src/components/ui/Table';
import { openModal } from '@/src/features/modals/Modal';
import { useIsDesktop } from '@/src/hooks/utils';
import { useGetZoneReferentsQuery } from '@/src/use-cases/zone-referents';
import { EditZoneReferentModal } from '../EditZoneReferentModal';
import {
  ZoneReferentLineDesktop,
  ZoneReferentLineMobile,
} from '../ZoneReferentLine';
import { getZoneLabel, groupLinesByZone } from '../referents.utils';
import {
  StyledZoneCard,
  StyledZoneCardHeader,
  StyledZoneReferentsHeader,
  StyledZoneReferentsPage,
  StyledZoneTable,
} from './ZoneReferentsList.styles';

const INTRO =
  "Pour chaque zone et chaque profil, le référent est le contact que les membres voient dans leur espace et pendant l'onboarding. Il signe les mails, répond aux messages staff et est tagué sur Slack. Un changement s'applique immédiatement à tous les membres concernés.";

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
          {zones.map(({ zone, lines: zoneLines }) => (
            <StyledZoneCard key={zone} data-testid={`zone-referents-${zone}`}>
              <StyledZoneCardHeader>
                <H4 title={getZoneLabel(zone)} />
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

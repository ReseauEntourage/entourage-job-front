import { isAxiosError } from 'axios';
import {
  ZoneReferentAccountError,
  ZoneReferentGroup,
  ZoneReferentLine,
  ZoneReferentLineStatus,
} from '@/src/api/types';
import { ADMIN_ZONES, AdminZone } from '@/src/constants/departements';

/** Order of the zone cards on the page. */
export const ZONE_REFERENT_ZONES: AdminZone[] = [
  ADMIN_ZONES.PARIS,
  ADMIN_ZONES.LYON,
  ADMIN_ZONES.LILLE,
  ADMIN_ZONES.RENNES,
  ADMIN_ZONES.LORIENT,
  ADMIN_ZONES.SUDOUEST,
  ADMIN_ZONES.HZ,
];

export const ZONE_REFERENT_GROUPS: ZoneReferentGroup[] = [
  'candidate',
  'coach',
  'referer',
  'company',
];

export const ZONE_REFERENT_LINES_COUNT =
  ZONE_REFERENT_ZONES.length * ZONE_REFERENT_GROUPS.length;

const ZONE_LABELS: Record<AdminZone, string> = {
  [ADMIN_ZONES.PARIS]: 'Paris',
  [ADMIN_ZONES.LYON]: 'Lyon',
  [ADMIN_ZONES.LILLE]: 'Lille',
  [ADMIN_ZONES.RENNES]: 'Rennes',
  [ADMIN_ZONES.LORIENT]: 'Lorient',
  [ADMIN_ZONES.SUDOUEST]: 'Sud-Ouest',
  // HZ is shown as « National »
  [ADMIN_ZONES.HZ]: 'National',
};

// Profile column of the page
const GROUP_LABELS: Record<ZoneReferentGroup, string> = {
  candidate: 'Candidats',
  coach: 'Coachs',
  referer: 'Prescripteurs',
  company: 'Entreprises',
};

// Profile in the help of the contact email (« les coachs de Lille »)
const GROUP_MEMBERS_LABELS: Record<ZoneReferentGroup, string> = {
  candidate: 'candidats',
  coach: 'coachs',
  referer: 'prescripteurs',
  company: 'entreprises',
};

export const getZoneLabel = (zone: AdminZone) => ZONE_LABELS[zone] ?? zone;

export const getGroupLabel = (group: ZoneReferentGroup) =>
  GROUP_LABELS[group] ?? group;

/** « les coachs de Lille », « les coachs (National) ». */
export const getLineMembersLabel = ({ zone, group }: ZoneReferentLine) =>
  zone === ADMIN_ZONES.HZ
    ? `les ${GROUP_MEMBERS_LABELS[group]} (National)`
    : `les ${GROUP_MEMBERS_LABELS[group]} de ${getZoneLabel(zone)}`;

export const getReferentName = ({ referent }: ZoneReferentLine) =>
  [referent.firstName, referent.lastName].filter(Boolean).join(' ');

export const ORIGINAL_CONFIGURATION_LABEL = 'Configuration d’origine';

/** « Pauline · 02/12/2026 », or the original configuration label. */
export const formatLastUpdate = ({
  updatedBy,
  updatedAt,
}: ZoneReferentLine) => {
  if (!updatedAt) {
    return ORIGINAL_CONFIGURATION_LABEL;
  }
  const date = new Date(updatedAt).toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
  return updatedBy ? `${updatedBy.firstName} · ${date}` : date;
};

export const countPendingLines = (lines: ZoneReferentLine[]) =>
  lines.filter(({ status }) => status === 'pending').length;

/** « 2 à confirmer » or « 4 lignes confirmées ». */
export const formatZoneStatus = (lines: ZoneReferentLine[]) => {
  const pending = countPendingLines(lines);
  if (pending === 0) {
    return `${lines.length} lignes confirmées`;
  }
  return `${pending} à confirmer`;
};

/** The lines of each zone, in the page order. */
export const groupLinesByZone = (lines: ZoneReferentLine[]) =>
  ZONE_REFERENT_ZONES.map((zone) => ({
    zone,
    lines: ZONE_REFERENT_GROUPS.map((group) =>
      lines.find((line) => line.zone === zone && line.group === group)
    ).filter((line): line is ZoneReferentLine => !!line),
  })).filter(({ lines: zoneLines }) => zoneLines.length > 0);

/** « Lille · Coachs ». */
export const formatLineTitle = ({ zone, group }: ZoneReferentLine) =>
  `${getZoneLabel(zone)} · ${getGroupLabel(group)}`;

/** Lines already held by an account, for the search results. */
export const getAssignmentsLabel = (
  userId: string,
  lines: ZoneReferentLine[]
) => {
  const zones = [
    ...new Set(
      lines
        .filter(({ referent }) => referent.userId === userId)
        .map(({ zone }) => getZoneLabel(zone))
    ),
  ];
  if (zones.length === 0) {
    return 'Admin';
  }
  const last = zones.pop();
  const list = zones.length > 0 ? `${zones.join(', ')} et ${last}` : last;
  return `Admin · référent(e) de ${list}`;
};

export const isLinePending = (status: ZoneReferentLineStatus) =>
  status === 'pending';

/** The 409 of an action that would remove a referent account, if it is one. */
export const getReferentAccountError = (
  error: unknown
): ZoneReferentAccountError | null => {
  if (!isAxiosError(error) || error.response?.status !== 409) {
    return null;
  }
  const data = error.response.data as Partial<ZoneReferentAccountError>;
  return data?.error === 'REFERENT_ACCOUNT' && Array.isArray(data.assignments)
    ? (data as ZoneReferentAccountError)
    : null;
};

/** First letters of the first and last names, « ? » without a name. */
export const getInitials = (
  firstName?: string | null,
  lastName?: string | null
) =>
  [firstName, lastName]
    .map((name) => name?.trim().charAt(0).toUpperCase() ?? '')
    .join('') || '?';

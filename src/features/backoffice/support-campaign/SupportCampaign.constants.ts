export const SUPPORT_CAMPAIGN_PATH = '/backoffice/soutien-fin-annee';
export const DASHBOARD_PATH = '/backoffice/dashboard';
export const MESSAGING_PATH = '/backoffice/messaging';
/** Same page as the ethics charter of the messaging */
export const CHARTER_PATH = '/conseils-posture';

export const getSelectionCountLabel = (selected: number, total: number) => {
  if (selected === 0) {
    return 'aucune personne sélectionnée';
  }
  return `${selected} ${
    selected > 1 ? 'personnes sélectionnées' : 'personne sélectionnée'
  } sur ${total}`;
};

export const getSendLabel = (selected: number) =>
  `Envoyer à ${selected} ${selected > 1 ? 'personnes' : 'personne'}`;

const ZONE_LABELS: Record<string, string> = {
  PARIS: 'Paris',
  LYON: 'Lyon',
  LILLE: 'Lille',
  LORIENT: 'Lorient',
  RENNES: 'Rennes',
  SUDOUEST: 'Sud-Ouest',
};

/** Name of the coach's region, or null outside the named zones */
export const getZoneLabel = (zone?: string | null) =>
  (zone && ZONE_LABELS[zone]) || null;

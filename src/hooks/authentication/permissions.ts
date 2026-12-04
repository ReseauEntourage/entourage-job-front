import { UserRoles } from '@/src/constants/users';

export const authenticatedPermissions = [
  {
    paths: [
      '/backoffice/parametres',
      '/backoffice/profile/[userId]',
      '/backoffice/annuaire',
      '/backoffice/messaging',
      '/backoffice/companies/parametres',
      '/backoffice/companies/[companyId]',
      '/backoffice/alerte-candidats/[alertId]',
      '/backoffice/companies/[companyId]/collaborators',
      '/backoffice/events',
      '/backoffice/events/[eventId]',
      '/backoffice/checkin/[conversationId]',
      '/backoffice/groupes',
    ],
    roles: '*',
  },
  {
    paths: ['/backoffice/dashboard'],
    roles: [
      UserRoles.CANDIDATE,
      UserRoles.COACH,
      UserRoles.REFERER,
      UserRoles.ADMIN,
    ],
  },
  {
    paths: [
      '/backoffice/candidat/[candidateId]',
      '/backoffice/candidat/[candidateId]/cv',
    ],
    roles: [UserRoles.CANDIDATE, UserRoles.COACH, UserRoles.REFERER],
  },
  {
    paths: [
      '/backoffice/candidat/list',
      '/backoffice/referer/orienter/[step]',
      '/backoffice/referer/orienter/confirmation',
    ],
    roles: [UserRoles.REFERER],
  },
  {
    paths: ['/backoffice/admin'],
    roles: [UserRoles.ADMIN],
  },
  {
    // Year-end support campaign (send page of the support message)
    paths: ['/backoffice/soutien-fin-annee'],
    roles: [UserRoles.COACH],
  },
];

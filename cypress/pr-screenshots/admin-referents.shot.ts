import { interceptCurrentUserSubResources } from '../e2e/intercept/current-user.req';
import { interceptCurrentUser } from '../e2e/intercept/user/auth.req';
import { interceptGetUnseenCount } from '../e2e/intercept/user/messaging.req';
import bootstrap from '../e2e/test/bootstrap';
import { buildCurrentUser } from '../fixtures/src/messaging/messagingBuilders';

const ZONES = ['PARIS', 'LYON', 'LILLE', 'RENNES', 'LORIENT', 'SUDOUEST', 'HZ'];
const GROUPS = ['candidate', 'coach', 'referer', 'company'];
const MEMBER_ID = '00000000-0000-0000-0000-0000000000aa';

const REFERENTS = [
  { userId: 'user-laure', firstName: 'Laure', lastName: 'Dupont' },
  { userId: 'user-gabriella', firstName: 'Gabriella', lastName: 'Rossi' },
  { userId: 'user-julien', firstName: 'Julien', lastName: 'Bernard' },
];

const buildLines = (allConfirmed: boolean) =>
  ZONES.flatMap((zone, zoneIndex) =>
    GROUPS.map((group, groupIndex) => {
      const referent = REFERENTS[(zoneIndex + groupIndex) % REFERENTS.length];
      const confirmed = allConfirmed || (zoneIndex + groupIndex) % 3 === 0;
      return {
        zone,
        group,
        status: confirmed ? 'confirmed' : 'pending',
        referent: { ...referent, img: '', hasPicture: false },
        contactEmail: `${group}.${zone.toLowerCase()}@example.org`,
        updatedBy: confirmed ? { firstName: 'Pauline', lastName: 'M' } : null,
        updatedAt: confirmed ? '2026-12-02T10:00:00.000Z' : null,
      };
    })
  );

describe('Les référents (admin)', () => {
  bootstrap();

  const interceptAdmin = () => {
    window.localStorage.setItem('entourage-pro-modal-closed', 'true');
    window.localStorage.setItem('access-token', 'fake-access-token');
    interceptCurrentUser({
      statusCode: 200,
      body: buildCurrentUser({
        role: 'Admin',
        firstName: 'Camille',
        lastName: 'Martin',
      }),
    });
    interceptCurrentUserSubResources();
    interceptGetUnseenCount({ statusCode: 200, body: 0 });
    cy.intercept('GET', '/zone-referents/admins*', {
      statusCode: 200,
      body: REFERENTS.map(({ userId, firstName, lastName }) => ({
        id: userId,
        firstName,
        lastName,
        email: `${firstName.toLowerCase()}@example.org`,
        hasPicture: false,
      })),
    }).as('searchAdmins');
  };

  it('page Référents, lignes à confirmer et modale Modifier', () => {
    interceptAdmin();
    cy.intercept('GET', '/zone-referents', {
      statusCode: 200,
      body: buildLines(false),
    }).as('getZoneReferents');

    cy.visit('/backoffice/admin/referents');
    cy.wait('@getCurrent');
    cy.wait('@getZoneReferents');
    cy.get('[data-testid="zone-referents-banner"]').should('be.visible');

    cy.capture('Page Référents', {
      caption:
        'Les 7 zones (Hors zone affichée « National »), 4 lignes chacune, badges « À confirmer » / « Confirmé » et compteur en tête.',
    });

    cy.get('[data-testid="zone-referent-edit-LILLE-coach"]').click();
    cy.get('[data-testid="zone-referent-save"]').should('be.visible');
    cy.capture('Modale Modifier', {
      caption:
        'Référent(e) choisi(e) parmi les admins, email de contact, état « À confirmer ».',
      capture: 'viewport',
    });

    cy.intercept('PUT', '/zone-referents/LILLE/coach', {
      statusCode: 400,
      body: {},
    }).as('putZoneReferent');
    cy.get('#zone-referent-contact-email').clear().type('coach.lille@example');
    cy.get('[data-testid="zone-referent-save"]').click();
    cy.get('[data-testid="zone-referent-refused"]').should('be.visible');
    cy.capture('Modale Modifier en erreur', {
      caption: 'Email invalide : le message d’erreur et le refus en tête.',
      capture: 'viewport',
    });
  });

  it('toutes les lignes confirmées', () => {
    interceptAdmin();
    cy.intercept('GET', '/zone-referents', {
      statusCode: 200,
      body: buildLines(true),
    }).as('getZoneReferents');

    cy.visit('/backoffice/admin/referents');
    cy.wait('@getZoneReferents');
    cy.get('[data-testid="zone-referents-banner"]').should(
      'contain',
      'Les 28 lignes sont confirmées.'
    );
    cy.capture('Toutes les lignes confirmées', {
      caption: 'Bandeau de succès, plus aucun badge « À confirmer ».',
    });
  });

  it('suppression refusée d’un compte référent', () => {
    interceptAdmin();
    cy.intercept('GET', `/users/${MEMBER_ID}`, {
      statusCode: 200,
      body: {
        id: MEMBER_ID,
        firstName: 'Gabriella',
        lastName: 'Rossi',
        email: 'gabriella.rossi@example.org',
        phone: '0612345678',
        role: 'Admin',
        zone: 'LYON',
        gender: 1,
        lastConnection: null,
        userProfile: { id: 'profile-gabriella', hasPicture: false },
      },
    }).as('getMember');
    cy.intercept('DELETE', `/users/${MEMBER_ID}`, {
      statusCode: 409,
      body: {
        error: 'REFERENT_ACCOUNT',
        assignments: ['Lyon — coach', 'Lyon — prescripteur'],
      },
    }).as('deleteMember');

    cy.visit(`/backoffice/admin/membres/${MEMBER_ID}/parametres`);
    cy.wait('@getMember');
    cy.contains('button', 'Supprimer').click();
    cy.get('.ReactModal__Content input').type('SUPPRIMER');
    cy.contains('button', 'Supprimer le membre').click();
    cy.wait('@deleteMember');
    cy.get('[data-testid="referent-account-refused"]').should('be.visible');
    cy.capture('Suppression impossible', {
      caption: 'Les lignes à réattribuer, et le lien vers la page Référents.',
      capture: 'viewport',
    });
  });
});

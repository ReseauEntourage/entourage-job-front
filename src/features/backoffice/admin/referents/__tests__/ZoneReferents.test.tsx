import '@testing-library/jest-dom';
import { fireEvent, screen, waitFor } from '@testing-library/react';
// eslint-disable-next-line import-x/no-named-as-default
import expect from 'expect';
import React from 'react';
import { ZoneReferentLine } from '@/src/api/types';
import { StaffContactPicture } from '@/src/features/backoffice/StaffContactCard/StaffContactPicture';
import { renderWithProviders } from '@/src/store/testUtils/renderWithProviders';
import { ZoneReferentSaveError } from '@/src/use-cases/zone-referents';
import { EditZoneReferentModal } from '../EditZoneReferentModal';
import { ReferentAccountRefusedModal } from '../ReferentAccountRefusedModal';
import { ZoneReferentAvatar } from '../ZoneReferentLine/ZoneReferentLine.parts';
import { ZoneReferentsList } from '../ZoneReferentsList';
import {
  formatLastUpdate,
  getAssignmentsLabel,
  getInitials,
  getReferentAccountError,
  ZONE_REFERENT_GROUPS,
  ZONE_REFERENT_ZONES,
} from '../referents.utils';

const mockUseZoneReferents = jest.fn();
const mockUpdate = jest.fn();
const mockSearch = jest.fn();
let mockIsDesktop = true;

jest.mock('next/router', () => ({
  useRouter: () => ({
    query: {},
    asPath: '/backoffice/admin/referents',
    push: jest.fn(),
    events: { on: jest.fn(), off: jest.fn(), emit: jest.fn() },
  }),
}));
jest.mock('@/src/features/modals/Modal', () => ({
  ...jest.requireActual('@/src/features/modals/Modal'),
  openModal: jest.fn(),
}));
jest.mock('@/src/hooks/utils', () => ({
  ...jest.requireActual('@/src/hooks/utils'),
  useIsDesktop: () => mockIsDesktop,
  useIsMobile: () => !mockIsDesktop,
}));
jest.mock('@/src/use-cases/zone-referents', () => ({
  ...jest.requireActual('@/src/use-cases/zone-referents'),
  useGetZoneReferentsQuery: () => mockUseZoneReferents(),
  useUpdateZoneReferentMutation: () => [mockUpdate, { isLoading: false }],
  useLazySearchZoneReferentAdminsQuery: () => [mockSearch],
}));

const buildLine = (
  props: Partial<ZoneReferentLine> = {}
): ZoneReferentLine => ({
  zone: 'LILLE',
  group: 'coach',
  referent: {
    userId: 'user-laure',
    firstName: 'Laure',
    lastName: 'Dupont',
    img: '',
    hasPicture: false,
  },
  contactEmail: 'coachs.lille@entourage-pro.fr',
  updatedBy: null,
  updatedAt: null,
  ...props,
});

const buildMissingLine = (props: Partial<ZoneReferentLine> = {}) =>
  buildLine({ referent: null, contactEmail: null, ...props });

const buildAllLines = () =>
  ZONE_REFERENT_ZONES.flatMap((zone) =>
    ZONE_REFERENT_GROUPS.map((group) => buildLine({ zone, group }))
  );

describe('Zone referents', () => {
  beforeAll(() => {
    Element.prototype.scrollTo = jest.fn();
  });

  beforeEach(() => {
    jest.clearAllMocks();
    mockIsDesktop = true;
  });

  describe('ZoneReferentsList', () => {
    it('renders the 28 lines without status, banner or counter, and « National »', () => {
      mockUseZoneReferents.mockReturnValue({ data: buildAllLines() });

      renderWithProviders(<ZoneReferentsList />);

      expect(screen.getAllByText('Modifier')).toHaveLength(28);
      expect(screen.queryByText(/à confirmer/i)).not.toBeInTheDocument();
      expect(screen.queryByText('Statut')).not.toBeInTheDocument();
      expect(screen.queryByTestId('zone-referents-banner')).toBeNull();
      expect(screen.queryByText(/Non renseignée/)).not.toBeInTheDocument();
      expect(screen.getByText('National')).toBeInTheDocument();
      expect(screen.queryByText('HORS ZONE')).not.toBeInTheDocument();
    });

    it('shows « Non renseignée » for a line never saved, still editable', () => {
      const lines = buildAllLines();
      lines[0] = buildMissingLine({
        zone: lines[0].zone,
        group: lines[0].group,
      });
      mockUseZoneReferents.mockReturnValue({ data: lines });

      renderWithProviders(<ZoneReferentsList />);

      expect(screen.getAllByText('Non renseignée')).toHaveLength(1);
      expect(screen.getAllByText('Modifier')).toHaveLength(28);
      expect(screen.queryByText(/à confirmer/i)).not.toBeInTheDocument();
    });

    it('shows « Non renseignée » on the mobile card of a line never saved', () => {
      mockIsDesktop = false;
      mockUseZoneReferents.mockReturnValue({
        data: [buildMissingLine({ zone: 'LILLE', group: 'coach' })],
      });

      renderWithProviders(<ZoneReferentsList />);

      expect(screen.getByText('Non renseignée')).toBeInTheDocument();
    });

    it('renders a card per line below the desktop breakpoint', () => {
      mockIsDesktop = false;
      mockUseZoneReferents.mockReturnValue({ data: buildAllLines() });

      renderWithProviders(<ZoneReferentsList />);

      expect(
        screen.getByTestId('zone-referent-line-LILLE-coach')
      ).toBeInTheDocument();
    });
  });

  describe('EditZoneReferentModal', () => {
    const renderModal = () =>
      renderWithProviders(
        <EditZoneReferentModal line={buildLine()} lines={[buildLine()]} />
      );

    const setEmail = (value: string) =>
      fireEvent.change(screen.getByTestId('zone-referent-contact-email'), {
        target: { value },
      });

    it('saves the line', async () => {
      mockUpdate.mockResolvedValue({ data: buildLine() });
      renderModal();
      setEmail('nouveau.lille@entourage-pro.fr');

      fireEvent.click(screen.getByTestId('zone-referent-save'));

      await waitFor(() =>
        expect(mockUpdate).toHaveBeenCalledWith({
          zone: 'LILLE',
          group: 'coach',
          dto: {
            userId: 'user-laure',
            contactEmail: 'nouveau.lille@entourage-pro.fr',
          },
        })
      );
    });

    it('refuses an invalid email without calling the API', async () => {
      renderModal();
      setEmail('coachs.lille@entourage-pro');

      fireEvent.click(screen.getByTestId('zone-referent-save'));

      expect(
        await screen.findByTestId('zone-referent-refused')
      ).toBeInTheDocument();
      expect(
        screen.getByText(/Saisissez une adresse email valide/)
      ).toBeInTheDocument();
      expect(mockUpdate).not.toHaveBeenCalled();
    });

    it('shows the refusal of the server', async () => {
      mockUpdate.mockResolvedValue({
        error: ZoneReferentSaveError.INVALID_REFERENT,
      });
      renderModal();

      fireEvent.click(screen.getByTestId('zone-referent-save'));

      expect(
        await screen.findByTestId('zone-referent-refused')
      ).toBeInTheDocument();
      expect(
        screen.getByText(/Choisissez un compte admin/)
      ).toBeInTheDocument();
    });
  });

  describe('EditZoneReferentModal (line never saved)', () => {
    it('opens without referent nor email, and refuses a save without referent', async () => {
      renderWithProviders(
        <EditZoneReferentModal line={buildMissingLine()} lines={[]} />
      );

      expect(screen.getByTestId('zone-referent-contact-email')).toHaveValue('');
      expect(screen.queryByText(/configuration d/i)).not.toBeInTheDocument();

      fireEvent.click(screen.getByTestId('zone-referent-save'));

      expect(
        await screen.findByText(/Choisissez un compte admin/)
      ).toBeInTheDocument();
      expect(mockUpdate).not.toHaveBeenCalled();
    });
  });

  describe('EditZoneReferentModal (more cases)', () => {
    const renderModal = () =>
      renderWithProviders(
        <EditZoneReferentModal line={buildLine()} lines={[buildLine()]} />
      );

    it('shows an email refused by the server under the email field', async () => {
      mockUpdate.mockResolvedValue({
        error: ZoneReferentSaveError.INVALID_EMAIL,
      });
      renderModal();

      fireEvent.click(screen.getByTestId('zone-referent-save'));

      expect(
        await screen.findByText(/Saisissez une adresse email valide/)
      ).toBeInTheDocument();
      expect(
        screen.queryByText(/Choisissez un compte admin/)
      ).not.toBeInTheDocument();
    });

    it('hides the refusal once a field is edited', async () => {
      renderModal();
      fireEvent.change(screen.getByTestId('zone-referent-contact-email'), {
        target: { value: 'invalide' },
      });
      fireEvent.click(screen.getByTestId('zone-referent-save'));
      expect(
        await screen.findByTestId('zone-referent-refused')
      ).toBeInTheDocument();

      fireEvent.change(screen.getByTestId('zone-referent-contact-email'), {
        target: { value: 'coachs.lille@entourage-pro.fr' },
      });

      expect(
        screen.queryByTestId('zone-referent-refused')
      ).not.toBeInTheDocument();
    });
  });

  describe('ReferentAccountRefusedModal', () => {
    it('lists the lines to reassign', () => {
      renderWithProviders(
        <ReferentAccountRefusedModal
          name="Gabriella"
          assignments={['Lyon — coach', 'Lyon — prescripteur']}
          action="deletion"
        />
      );

      expect(screen.getByText('Suppression impossible')).toBeInTheDocument();
      expect(
        screen.getByText(/Gabriella est référent\(e\) de 2 lignes/)
      ).toBeInTheDocument();
      expect(screen.getByText('Lyon — prescripteur')).toBeInTheDocument();
    });
  });

  describe('StaffContactPicture', () => {
    it('shows the initial of a contact without picture', () => {
      renderWithProviders(
        <StaffContactPicture
          contact={{
            name: 'Laure',
            email: 'a@b.fr',
            img: 'placeholder.png',
            hasPicture: false,
          }}
          size={48}
        />
      );

      expect(screen.getByText('L')).toBeInTheDocument();
      expect(screen.queryByRole('img')).not.toBeInTheDocument();
    });
  });

  describe('ZoneReferentAvatar', () => {
    it('shows a placeholder for a line never saved', () => {
      renderWithProviders(<ZoneReferentAvatar line={buildMissingLine()} />);

      expect(screen.getByText('?')).toBeInTheDocument();
    });

    it('shows the initials of the first and last names', () => {
      renderWithProviders(
        <ZoneReferentAvatar
          line={buildLine({
            referent: {
              userId: 'user-laure',
              firstName: 'Laure',
              lastName: 'Dupont',
              img: '',
              hasPicture: false,
            },
          })}
        />
      );

      expect(screen.getByText('LD')).toBeInTheDocument();
    });
  });

  describe('utils', () => {
    it('formats the last update and the assignments', () => {
      expect(formatLastUpdate(buildMissingLine())).toBe('—');
      expect(
        formatLastUpdate(
          buildLine({
            updatedAt: '2026-12-02T10:00:00.000Z',
            updatedBy: { firstName: 'Pauline', lastName: 'M' },
          })
        )
      ).toBe('Pauline · 02/12/2026');
      expect(
        getAssignmentsLabel('user-laure', [
          buildLine(),
          buildLine({ zone: 'RENNES' }),
          buildMissingLine({ zone: 'LYON' }),
        ])
      ).toBe('Admin · référent(e) de Lille et Rennes');
    });

    it('builds the initials of a name', () => {
      expect(getInitials('Laure', 'Dupont')).toBe('LD');
      expect(getInitials('laure', null)).toBe('L');
      expect(getInitials('', null)).toBe('?');
    });

    it('recognises the 409 of a referent account only', () => {
      const error = {
        isAxiosError: true,
        response: {
          status: 409,
          data: { error: 'REFERENT_ACCOUNT', assignments: ['Lyon — coach'] },
        },
      };
      expect(getReferentAccountError(error)?.assignments).toEqual([
        'Lyon — coach',
      ]);
      expect(
        getReferentAccountError({
          isAxiosError: true,
          response: { status: 409, data: {} },
        })
      ).toBeNull();
    });
  });
});

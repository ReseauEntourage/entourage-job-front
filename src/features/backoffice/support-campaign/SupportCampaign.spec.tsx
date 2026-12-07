import '@testing-library/jest-dom';
import { fireEvent, screen, waitFor } from '@testing-library/react';
// eslint-disable-next-line import-x/no-named-as-default
import expect from 'expect';
import React from 'react';
import { SupportCampaign as SupportCampaignData } from '@/src/api/types';
import { useAuthenticatedUser } from '@/src/hooks/authentication/useAuthenticatedUser';
import { renderWithProviders } from '@/src/store/testUtils/renderWithProviders';
import {
  useGetSupportCampaignQuery,
  useSendSupportCampaignMutation,
} from '@/src/use-cases/support-campaign';
import { SupportCampaign } from './SupportCampaign';

const replace = jest.fn();
jest.mock('next/router', () => ({
  useRouter: () => ({ replace }),
}));
jest.mock('@/src/hooks/authentication/useAuthenticatedUser', () => ({
  useAuthenticatedUser: jest.fn(),
}));
jest.mock('@/src/use-cases/support-campaign', () => ({
  useGetSupportCampaignQuery: jest.fn(),
  useSendSupportCampaignMutation: jest.fn(),
}));
jest.mock('@/src/lib/gtag', () => ({ gaEvent: jest.fn() }));

const sendSupportCampaign = jest.fn();
const refetch = jest.fn();

const empty: SupportCampaignData = {
  status: 'available',
  candidates: [],
  isOtherZones: false,
  defaultMessage: 'Bonjour {prénom},',
  recipients: [],
};

const setup = (data: Partial<SupportCampaignData> | undefined) => {
  (useAuthenticatedUser as jest.Mock).mockReturnValue({
    firstName: 'Camille',
    zone: 'LYON',
  });
  (useGetSupportCampaignQuery as jest.Mock).mockReturnValue({
    data: data && { ...empty, ...data },
    isError: false,
    refetch,
  });
  (useSendSupportCampaignMutation as jest.Mock).mockReturnValue([
    sendSupportCampaign,
    { isLoading: false },
  ]);
  return renderWithProviders(<SupportCampaign />);
};

describe('SupportCampaign', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  ['inactive'].forEach((status) => {
    it(`sends the ${status} coach back to the dashboard`, async () => {
      setup({ status: status as SupportCampaignData['status'] });
      await waitFor(() =>
        expect(replace).toHaveBeenCalledWith('/backoffice/dashboard')
      );
    });
  });

  it('shows the confirmation to a coach who already sent', () => {
    setup({
      status: 'sent',
      recipients: [
        {
          candidateId: 'a',
          conversationId: 'c',
          firstName: 'Joseph',
          hasPicture: false,
        },
      ],
    });
    expect(
      screen.getByTestId('support-campaign-confirmation')
    ).toBeInTheDocument();
    expect(screen.getByText('Joseph')).toBeInTheDocument();
    expect(screen.queryByLabelText('Votre message')).not.toBeInTheDocument();
  });

  it('shows the form to a coach who has not sent yet', () => {
    setup({});
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      "Cette fin d'année,envoyez un message de soutien"
    );
    expect(screen.getByLabelText('Votre message')).toBeInTheDocument();
    expect(replace).not.toHaveBeenCalled();
  });

  it('shows the error and keeps the form when nothing was sent', async () => {
    sendSupportCampaign.mockReturnValue({
      unwrap: () => Promise.resolve({ sent: [], failed: ['a'] }),
    });
    setup({
      candidates: [
        {
          id: 'a',
          firstName: 'Nadia',
          lastName: 'Martin',
          role: 'Candidat',
          gender: 1,
          hasPicture: false,
          achievements: [],
          unavailableAt: null,
          sectorOccupations: [],
        } as unknown as SupportCampaignData['candidates'][number],
      ],
    });
    fireEvent.click(
      screen.getByRole('checkbox', { name: 'Sélectionner Nadia M.' })
    );
    fireEvent.click(screen.getByTestId('support-campaign-send'));
    expect(
      await screen.findByTestId('support-campaign-error')
    ).toBeInTheDocument();
    expect(screen.getByLabelText('Votre message')).toHaveValue(
      'Bonjour {prénom},'
    );
  });

  it('reads the state again when the send fails, and once more after a 409', async () => {
    jest.useFakeTimers();
    sendSupportCampaign.mockReturnValue({
      unwrap: () =>
        Promise.reject({ isAxiosError: true, response: { status: 409 } }),
    });
    setup({
      candidates: [
        {
          id: 'a',
          firstName: 'Nadia',
          lastName: 'Martin',
          role: 'Candidat',
          gender: 1,
          hasPicture: false,
          achievements: [],
          unavailableAt: null,
          sectorOccupations: [],
        } as unknown as SupportCampaignData['candidates'][number],
      ],
    });
    fireEvent.click(
      screen.getByRole('checkbox', { name: 'Sélectionner Nadia M.' })
    );
    fireEvent.click(screen.getByTestId('support-campaign-send'));
    await waitFor(() => expect(refetch).toHaveBeenCalledTimes(1));
    jest.advanceTimersByTime(4000);
    expect(refetch).toHaveBeenCalledTimes(2);
    jest.useRealTimers();
  });
});

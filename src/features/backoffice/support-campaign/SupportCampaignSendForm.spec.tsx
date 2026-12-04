import '@testing-library/jest-dom';
import { fireEvent, screen } from '@testing-library/react';
// eslint-disable-next-line import-x/no-named-as-default
import expect from 'expect';
import React from 'react';
import { PublicProfile } from '@/src/api/types';
import { Genders } from '@/src/constants/genders';
import { UserRoles } from '@/src/constants/users';
import { renderWithProviders } from '@/src/store/testUtils/renderWithProviders';
import {
  SupportCampaignSendForm,
  SupportCampaignSendFormProps,
} from './SupportCampaignSendForm';

jest.mock('@/src/lib/gtag', () => ({ gaEvent: jest.fn() }));

const candidate = (id: string, firstName: string) =>
  ({
    id,
    firstName,
    lastName: 'Martin',
    role: UserRoles.CANDIDATE,
    gender: Genders.FEMALE,
    hasPicture: false,
    achievements: [],
    unavailableAt: null,
    sectorOccupations: [],
  }) as unknown as PublicProfile;

const setup = (overrides: Partial<SupportCampaignSendFormProps> = {}) => {
  const onSend = jest.fn();
  renderWithProviders(
    <SupportCampaignSendForm
      candidates={[candidate('a', 'Nadia'), candidate('b', 'Awa')]}
      isOtherZones={false}
      zoneLabel="Lyon"
      defaultMessage="Bonjour {prénom},"
      isSending={false}
      hasFailed={false}
      onSend={onSend}
      {...overrides}
    />
  );
  return { onSend };
};

const sendButton = () => screen.getByTestId('support-campaign-send');

describe('SupportCampaignSendForm', () => {
  it('shows the candidates and the pre-filled message on the same page', () => {
    setup();
    expect(
      screen.getAllByRole('checkbox', { name: /Sélectionner/ })
    ).toHaveLength(2);
    expect(screen.getByLabelText('Votre message')).toHaveValue(
      'Bonjour {prénom},'
    );
    expect(
      screen.getByText(/Des candidats de votre région, Lyon/)
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /charte éthique/ })
    ).toHaveAttribute('href', '/conseils-posture');
  });

  it('cannot send without a selected candidate', () => {
    setup();
    expect(sendButton()).toBeDisabled();
    expect(sendButton()).toHaveTextContent('Choisissez au moins une personne');
  });

  it('selects every candidate, then lets one be unselected', () => {
    setup();
    fireEvent.click(screen.getByRole('button', { name: 'Tout sélectionner' }));
    expect(sendButton()).toHaveTextContent('Envoyer à 2 personnes');
    expect(
      screen.getByRole('button', { name: 'Tout désélectionner' })
    ).toBeInTheDocument();
    fireEvent.click(
      screen.getByRole('checkbox', { name: 'Sélectionner Awa M.' })
    );
    expect(sendButton()).toHaveTextContent('Envoyer à 1 personne');
  });

  it('sends the selection with the text edited by the coach', () => {
    const { onSend } = setup();
    fireEvent.click(
      screen.getByRole('checkbox', { name: 'Sélectionner Nadia M.' })
    );
    fireEvent.change(screen.getByLabelText('Votre message'), {
      target: { value: 'Mon mot pour {prénom}' },
    });
    fireEvent.click(sendButton());
    expect(onSend).toHaveBeenCalledWith({
      candidateIds: ['a'],
      content: 'Mon mot pour {prénom}',
    });
  });

  it('does not mention the region when the candidates come from other zones', () => {
    setup({ isOtherZones: true });
    expect(
      screen.queryByText(/Des candidats de votre région/)
    ).not.toBeInTheDocument();
    expect(
      screen.getByText('aucune personne sélectionnée')
    ).toBeInTheDocument();
    expect(screen.queryByText(/Lyon/)).not.toBeInTheDocument();
    expect(screen.queryByText(/d'autres régions/)).not.toBeInTheDocument();
  });

  it('does not mention the region of a coach without zone', () => {
    setup({ zoneLabel: null });
    expect(
      screen.queryByText(/Des candidats de votre région/)
    ).not.toBeInTheDocument();
  });

  it('keeps the input and offers to retry after a failed send', () => {
    setup({ hasFailed: true });
    expect(screen.getByTestId('support-campaign-error')).toBeInTheDocument();
    fireEvent.click(
      screen.getByRole('checkbox', { name: 'Sélectionner Nadia M.' })
    );
    expect(sendButton()).toHaveTextContent("Réessayer l'envoi");
  });
});

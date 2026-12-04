import '@testing-library/jest-dom';
import { screen, within } from '@testing-library/react';
// eslint-disable-next-line import-x/no-named-as-default
import expect from 'expect';
import React from 'react';
import { renderWithProviders } from '@/src/store/testUtils/renderWithProviders';
import { SupportCampaignConfirmation } from './SupportCampaignConfirmation';

describe('SupportCampaignConfirmation', () => {
  it('thanks the coach and cites only the candidates who received the message', () => {
    renderWithProviders(
      <SupportCampaignConfirmation
        coachFirstName="Camille"
        recipients={[
          {
            candidateId: 'a',
            conversationId: 'c1',
            firstName: 'Samir',
            hasPicture: true,
          },
          {
            candidateId: 'b',
            conversationId: 'c2',
            firstName: 'Nadia',
            hasPicture: false,
          },
        ]}
      />
    );
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Merci Camille,vos messages ont bien été envoyés'
    );
    expect(
      screen.getByText(
        (_, element) =>
          element?.tagName === 'P' &&
          (element.textContent ?? '').startsWith('2 candidats ont reçu vos')
      )
    ).toBeInTheDocument();
    const list = screen.getByRole('list', {
      name: 'Candidats qui ont reçu votre message',
    });
    expect(within(list).getAllByRole('listitem')).toHaveLength(2);
    expect(within(list).getByText('Samir')).toBeInTheDocument();
    expect(within(list).getByText('Nadia')).toBeInTheDocument();
    // The shared profile picture component, as everywhere else
    expect(within(list).getByAltText('photo de Samir')).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /Voir mes conversations/ })
    ).toHaveAttribute('href', '/backoffice/messaging');
  });
});

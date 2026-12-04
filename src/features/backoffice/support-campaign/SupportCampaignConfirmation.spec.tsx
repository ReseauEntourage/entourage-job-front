import '@testing-library/jest-dom';
import { render, screen, within } from '@testing-library/react';
// eslint-disable-next-line import-x/no-named-as-default
import expect from 'expect';
import React from 'react';
import { SupportCampaignConfirmation } from './SupportCampaignConfirmation';

describe('SupportCampaignConfirmation', () => {
  it('thanks the coach and cites only the candidates who received the message', () => {
    render(
      <SupportCampaignConfirmation
        coachFirstName="Camille"
        recipients={[
          { candidateId: 'a', conversationId: 'c1', firstName: 'Samir' },
          { candidateId: 'b', conversationId: 'c2', firstName: 'Nadia' },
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
    expect(
      within(list)
        .getAllByRole('listitem')
        .map((item) => item.textContent)
    ).toEqual(['SSamir', 'NNadia']);
    expect(
      screen.getByRole('link', { name: /Voir mes conversations/ })
    ).toHaveAttribute('href', '/backoffice/messaging');
  });
});

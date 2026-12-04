import '@testing-library/jest-dom';
import { fireEvent, render, screen } from '@testing-library/react';
// eslint-disable-next-line import-x/no-named-as-default
import expect from 'expect';
import React from 'react';
import { useGetSupportCampaignStatusQuery } from '@/src/use-cases/support-campaign';
import {
  DashboardSupportCampaignBanner,
  SUPPORT_CAMPAIGN_BANNER_DISMISSED_KEY,
} from './DashboardSupportCampaignBanner';

jest.mock('@/src/use-cases/support-campaign', () => ({
  useGetSupportCampaignStatusQuery: jest.fn(),
}));

const setup = (status: string | undefined) => {
  (useGetSupportCampaignStatusQuery as jest.Mock).mockReturnValue({
    data: status ? { status } : undefined,
  });
  return render(<DashboardSupportCampaignBanner />);
};

describe('DashboardSupportCampaignBanner', () => {
  beforeEach(() => {
    window.sessionStorage.clear();
  });

  [undefined, 'inactive', 'sent'].forEach((status) => {
    it(`renders nothing when the campaign is ${status ?? 'unknown'}`, () => {
      const { container } = setup(status);
      expect(container).toBeEmptyDOMElement();
    });
  });

  it('leads a coach who has not sent yet to the send page', () => {
    setup('available');
    expect(
      screen.getByText("Cette fin d'année, un petit mot peut compter beaucoup")
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /Envoyer un message/ })
    ).toHaveAttribute('href', '/backoffice/soutien-fin-annee');
  });

  it('hides the banner for the session when the coach closes it', () => {
    const { container } = setup('available');
    fireEvent.click(screen.getByRole('button', { name: 'Masquer ce message' }));
    expect(container).toBeEmptyDOMElement();
    expect(
      window.sessionStorage.getItem(SUPPORT_CAMPAIGN_BANNER_DISMISSED_KEY)
    ).toBe('true');
  });

  it('stays hidden when it was closed earlier in the session', () => {
    window.sessionStorage.setItem(
      SUPPORT_CAMPAIGN_BANNER_DISMISSED_KEY,
      'true'
    );
    const { container } = setup('available');
    expect(container).toBeEmptyDOMElement();
  });
});

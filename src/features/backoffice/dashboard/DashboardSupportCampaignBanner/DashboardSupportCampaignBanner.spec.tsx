import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
// eslint-disable-next-line import-x/no-named-as-default
import expect from 'expect';
import React from 'react';
import { useGetSupportCampaignQuery } from '@/src/use-cases/support-campaign';
import { DashboardSupportCampaignBanner } from './DashboardSupportCampaignBanner';

jest.mock('@/src/use-cases/support-campaign', () => ({
  useGetSupportCampaignQuery: jest.fn(),
}));

const setup = (status: string | undefined) => {
  (useGetSupportCampaignQuery as jest.Mock).mockReturnValue({
    data: status ? { status } : undefined,
  });
  return render(<DashboardSupportCampaignBanner />);
};

describe('DashboardSupportCampaignBanner', () => {
  [undefined, 'inactive', 'not_targeted', 'sent'].forEach((status) => {
    it(`renders nothing when the campaign is ${status ?? 'unknown'}`, () => {
      const { container } = setup(status);
      expect(container).toBeEmptyDOMElement();
    });
  });

  it('leads a targeted coach to the send page', () => {
    setup('available');
    expect(
      screen.getByText("Cette fin d'année, un petit mot peut compter beaucoup")
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /Envoyer un message/ })
    ).toHaveAttribute('href', '/backoffice/soutien-fin-annee');
  });
});

import '@testing-library/jest-dom';
import { screen } from '@testing-library/react';
// eslint-disable-next-line import-x/no-named-as-default
import expect from 'expect';
import React from 'react';
import { renderWithProviders } from '@/src/store/testUtils/renderWithProviders';
import { StaffContactCard } from './StaffContactCard';

const mockStaffContact = jest.fn();
jest.mock('@/src/hooks/useCurrentUserStaffContact', () => ({
  useCurrentUserStaffContact: () => mockStaffContact(),
}));
jest.mock('@/src/hooks/current-user/useCurrentUserProfile', () => ({
  useCurrentUserProfile: () => ({ department: 'Nord (59)' }),
}));
jest.mock('@/src/use-cases/current-user', () => ({
  ...jest.requireActual('@/src/use-cases/current-user'),
  fetchStaffContactSelectors: {
    selectIsFetchStaffContactIdle: () => false,
    selectIsFetchStaffContactRequested: () => false,
  },
}));

const contact = {
  name: 'Laure',
  email: 'coachs.lille@entourage-pro.fr',
  img: 'https://example.org/profile-placeholder.png',
};

describe('StaffContactCard', () => {
  (['full', 'compact'] as const).forEach((variant) => {
    it(`shows the initial of a referent without picture (${variant})`, () => {
      mockStaffContact.mockReturnValue({ ...contact, hasPicture: false });
      renderWithProviders(<StaffContactCard variant={variant} />);

      expect(screen.getByText('L')).toBeInTheDocument();
      expect(screen.queryByRole('img')).not.toBeInTheDocument();
    });
  });

  it('shows the picture of a referent who has one', () => {
    mockStaffContact.mockReturnValue({ ...contact, hasPicture: true });
    renderWithProviders(<StaffContactCard />);

    expect(screen.getByRole('img', { name: 'Laure' })).toBeInTheDocument();
  });
});

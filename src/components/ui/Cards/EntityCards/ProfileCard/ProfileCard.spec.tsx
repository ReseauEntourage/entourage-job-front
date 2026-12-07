import '@testing-library/jest-dom';
import { fireEvent, screen } from '@testing-library/react';
// eslint-disable-next-line import-x/no-named-as-default
import expect from 'expect';
import React from 'react';
import { Genders } from '@/src/constants/genders';
import { UserRoles } from '@/src/constants/users';
import { renderWithProviders } from '@/src/store/testUtils/renderWithProviders';
import { ProfileCard, ProfileCardProps } from './ProfileCard';

jest.mock('@/src/lib/gtag', () => ({ gaEvent: jest.fn() }));

const props: ProfileCardProps = {
  userId: 'candidate-id',
  firstName: 'Samir',
  lastName: 'Benali',
  role: UserRoles.CANDIDATE,
  gender: Genders.MALE,
  hasPicture: false,
  achievements: [],
  isAvailable: true,
};

describe('ProfileCard', () => {
  it('is a link to the profile in the directory', () => {
    renderWithProviders(<ProfileCard {...props} />);
    expect(screen.getByRole('link')).toHaveAttribute(
      'href',
      '/backoffice/profile/[userId]?userId=candidate-id'
    );
    expect(screen.queryByRole('checkbox')).not.toBeInTheDocument();
  });

  describe('with a selection', () => {
    it('has a selection checkbox and a separate profile link', () => {
      renderWithProviders(
        <ProfileCard
          {...props}
          selection={{ selected: true, onToggle: jest.fn() }}
        />
      );
      const checkbox = screen.getByRole('checkbox', {
        name: 'Sélectionner Samir B.',
      });
      expect(checkbox).toHaveAttribute('aria-checked', 'true');
      // The checkbox is a real button: reachable and usable with the keyboard
      expect(checkbox.tagName).toBe('BUTTON');
      const link = screen.getByRole('link', { name: /Voir le profil/ });
      expect(link).toHaveAttribute('target', '_blank');
      // No interactive control nested in another one
      expect(checkbox).not.toContainElement(link);
      expect(link.closest('[role="checkbox"]')).toBeNull();
    });

    it('toggles once on the checkbox, and on a click anywhere on the card', () => {
      const onToggle = jest.fn();
      renderWithProviders(
        <ProfileCard {...props} selection={{ selected: false, onToggle }} />
      );
      fireEvent.click(
        screen.getByRole('checkbox', { name: 'Sélectionner Samir B.' })
      );
      expect(onToggle).toHaveBeenCalledTimes(1);
      fireEvent.click(screen.getByText('Samir B.'));
      expect(onToggle).toHaveBeenCalledTimes(2);
    });

    it('opens the profile without toggling the card', () => {
      const onToggle = jest.fn();
      renderWithProviders(
        <ProfileCard {...props} selection={{ selected: false, onToggle }} />
      );
      fireEvent.click(screen.getByRole('link', { name: /Voir le profil/ }));
      expect(onToggle).not.toHaveBeenCalled();
    });
  });
});

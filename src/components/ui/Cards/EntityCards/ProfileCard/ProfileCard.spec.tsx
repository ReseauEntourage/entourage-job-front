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
    it('is a checkbox card, no longer a link to the profile', () => {
      renderWithProviders(
        <ProfileCard
          {...props}
          selection={{ selected: true, onToggle: jest.fn() }}
        />
      );
      const card = screen.getByRole('checkbox', {
        name: 'Sélectionner Samir B.',
      });
      expect(card).toHaveAttribute('aria-checked', 'true');
      expect(
        screen.getByRole('link', { name: /Voir le profil/ })
      ).toHaveAttribute('target', '_blank');
    });

    it('toggles on a click, a key press or the checkbox', () => {
      const onToggle = jest.fn();
      renderWithProviders(
        <ProfileCard {...props} selection={{ selected: false, onToggle }} />
      );
      const card = screen.getByRole('checkbox', {
        name: 'Sélectionner Samir B.',
      });
      fireEvent.click(card);
      fireEvent.keyDown(card, { key: ' ' });
      fireEvent.click(
        document.getElementById(
          'profile-card-selection-candidate-id'
        ) as HTMLElement
      );
      expect(onToggle).toHaveBeenCalledTimes(3);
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

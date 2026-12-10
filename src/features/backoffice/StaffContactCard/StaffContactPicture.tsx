import React from 'react';
import { StaffContact } from '@/src/api/types';
import { LegacyImg } from '@/src/components/ui';
import { ImgProfile } from '@/src/components/ui/Images/ImgProfile/ImgProfile';
import { COLORS } from '@/src/constants/styles';

// Ratio of the mockup: 44px letters on a 120px picture, 18px on 48px
export const getInitialFontSize = (size: number) => Math.round(size * 0.37);

/**
 * Picture of the staff contact, or the initial of its name on a darkTeal disc
 * when its account has no picture. Rendered inside a sized round container.
 */
export const StaffContactPicture = ({
  contact,
  size,
}: {
  contact: StaffContact;
  size: number;
}) => {
  if (contact.hasPicture === false) {
    return (
      <ImgProfile
        pictureUrl={null}
        placeholder={contact.name}
        size={size}
        bgColor={COLORS.darkTeal}
        initialFontSize={getInitialFontSize(size)}
        alt={contact.name}
      />
    );
  }
  return <LegacyImg src={contact.img} alt={contact.name} cover />;
};

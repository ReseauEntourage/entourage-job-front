import React from 'react';
import { ZoneReferentLine } from '@/src/api/types';
import { ImgUserProfile } from '@/src/components/ui/Images';
import { ImgProfile } from '@/src/components/ui/Images/ImgProfile/ImgProfile';
import { COLORS } from '@/src/constants/styles';
import { getInitialFontSize } from '@/src/features/backoffice/StaffContactCard/StaffContactPicture';
import { getInitials, getReferentName } from '../referents.utils';

/** Picture of the referent account, or its initial on a darkTeal disc. */
export function ZoneReferentAvatar({
  line,
  size = 40,
}: {
  line: ZoneReferentLine;
  size?: number;
}) {
  const referent = line.referent;
  const name = getReferentName(line) || '?';
  const initials = getInitials(referent?.firstName, referent?.lastName);
  const initialFontSize = getInitialFontSize(size);
  if (!referent) {
    return (
      <ImgProfile
        pictureUrl={null}
        placeholder={name}
        initials={initials}
        initialFontSize={initialFontSize}
        size={size}
        bgColor={COLORS.darkTeal}
      />
    );
  }
  return (
    <ImgUserProfile
      user={{ id: referent.userId, firstName: name }}
      hasPicture={referent.hasPicture}
      size={size}
      bgColor={COLORS.darkTeal}
      initials={initials}
      initialFontSize={initialFontSize}
    />
  );
}

import React from 'react';
import { ZoneReferentLine } from '@/src/api/types';
import { Badge, BadgeVariant } from '@/src/components/ui/Badge';
import { LucidIcon } from '@/src/components/ui/Icons/LucidIcon';
import { ImgUserProfile } from '@/src/components/ui/Images';
import { ImgProfile } from '@/src/components/ui/Images/ImgProfile/ImgProfile';
import { COLORS } from '@/src/constants/styles';
import { getReferentName } from '../referents.utils';

/** « Confirmé » or « À confirmer ». */
export function ZoneReferentStatusBadge({
  status,
}: Pick<ZoneReferentLine, 'status'>) {
  if (status === 'pending') {
    return (
      <Badge
        variant={BadgeVariant.ExtraLightAmber}
        size="small"
        dataTestId="zone-referent-badge-pending"
      >
        À confirmer
      </Badge>
    );
  }
  return (
    <Badge
      variant={BadgeVariant.ExtraLightGreen}
      size="small"
      dataTestId="zone-referent-badge-confirmed"
    >
      <LucidIcon name="Check" size={14} color={COLORS.mediumGreen} />
      Confirmé
    </Badge>
  );
}

/** Picture of the referent account, or its initial on a darkTeal disc. */
export function ZoneReferentAvatar({
  line,
  size = 40,
}: {
  line: ZoneReferentLine;
  size?: number;
}) {
  const { referent } = line;
  const name = getReferentName(line) || '?';
  if (!referent.userId) {
    return (
      <ImgProfile
        pictureUrl={null}
        placeholder={name}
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
    />
  );
}

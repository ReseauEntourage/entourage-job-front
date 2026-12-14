import React from 'react';
import { LayoutBackOffice } from '@/src/components/layouts/LayoutBackOffice';
import { ZoneReferentsList } from '@/src/features/backoffice/admin/referents/ZoneReferentsList';

const ZoneReferentsAdmin = () => {
  return (
    <LayoutBackOffice title="Les référents">
      <ZoneReferentsList />
    </LayoutBackOffice>
  );
};

export default ZoneReferentsAdmin;

import React from 'react';
import { LayoutBackOffice } from '@/src/components/layouts/LayoutBackOffice';
import { SupportCampaign } from '@/src/features/backoffice/support-campaign';

const SupportCampaignPage = () => {
  return (
    <LayoutBackOffice title="Message de soutien de fin d'année">
      <SupportCampaign />
    </LayoutBackOffice>
  );
};

export default SupportCampaignPage;

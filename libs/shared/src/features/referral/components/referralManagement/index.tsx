'use client';

import { ReferralTabsType } from '@/types';
import ApprovedTable from '../approvedTable';
import RequestsTable from '../requestTable';
import TabberWithTitles from '@/components/TabberWithTitles';
import { VENDOR_ENDPOINTS } from 'constants/endpoints';
import WhitelistedTable from '../whitelistedTable';

export default function ReferralManagement() {
  const tabs = [
    {
      label: 'Pre Approved',
      id: ReferralTabsType.Pre_Approved,
      render: (): React.ReactNode => {
        return <WhitelistedTable />;
      },
    },
    {
      label: 'Approved',
      id: ReferralTabsType.Approved,
      render: (): React.ReactNode => {
        return <ApprovedTable />;
      },
    },
    {
      label: 'New Request',
      id: ReferralTabsType.New_Request,
      render: (): React.ReactNode => {
        return <RequestsTable />;
      },
    },
  ];

  return (
    <TabberWithTitles
      title="Referral Requests"
      id="ReferalManagement"
      defaultActiveKey={ReferralTabsType.New_Request}
      baseLink={VENDOR_ENDPOINTS.REFERRALS}
      tabs={tabs}
    />
  );
}

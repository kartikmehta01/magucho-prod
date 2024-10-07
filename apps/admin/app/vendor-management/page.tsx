'use client';

import 'assets/style/vendor-styles';

import { ADMIN_ENDPOINTS } from 'constants/endpoints';
import TabberWithTitles from '@/components/TabberWithTitles';
import VendorRequestTable from '@/features/admin/components/vendorTableRequest';
import VendorTableListing from '@/features/admin/components/vendorTableListing';
import { VendorTabsType } from '@/types';

export default function VendorManagement() {
  const tabs = [
    {
      label: 'Vendors',
      id: VendorTabsType.Vendors,
      render: (): React.ReactNode => {
        return <VendorTableListing />;
      },
    },
    {
      label: 'Requests',
      id: VendorTabsType.Requests,
      render: (): React.ReactNode => {
        return <VendorRequestTable />;
      },
    },
  ];

  return (
    <TabberWithTitles
      title="Vendor Management"
      id="vendorManagement"
      defaultActiveKey={VendorTabsType.Requests}
      baseLink={ADMIN_ENDPOINTS.VENDOR_MANAGEMENT.HOME}
      tabs={tabs}
    />
  );
}

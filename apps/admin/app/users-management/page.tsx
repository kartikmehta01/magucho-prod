'use client';

import 'assets/style/vendor-styles';

import { ADMIN_ENDPOINTS } from 'constants/endpoints';
import TabberWithTitles from '@/components/TabberWithTitles';
import UserTableListing from '@/features/admin/components/usersTableListing';
import { UsersTabsType } from '@/types';

export default function UsersManagement() {
  const tabs = [
    {
      label: 'Users',
      id: UsersTabsType.Users,
      render: (): React.ReactNode => {
        return <UserTableListing />;
      },
    },
  ];

  return (
    <TabberWithTitles
      title="Users Management"
      id="userManagement"
      defaultActiveKey={UsersTabsType.Users}
      baseLink={ADMIN_ENDPOINTS.USERS_MANAGEMENT.HOME}
      tabs={tabs}
    />
  );
}

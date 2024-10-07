'use client';

import BankLists from '../features/BankingDetails/components/BankLists';
import TabberWithTitles from '../components/TabberWithTitles';
import { VENDOR_ENDPOINTS } from '../constants/endpoints';

export enum PayoutsManagmentsTabs {
  payouts = 'PAYOUTS',
  bank = 'BANK',
}

const tabs = [
  {
    label: 'Banking details',
    id: PayoutsManagmentsTabs.bank,
    render: (): React.ReactNode => {
      return <BankLists />;
    },
  },
];

export default function PayoutsManagments() {
  return (
    <TabberWithTitles
      title="Banking Details"
      id="payoutsManagments"
      defaultActiveKey={PayoutsManagmentsTabs.bank}
      baseLink={VENDOR_ENDPOINTS.BANKING_DETAILS}
      tabs={tabs}
    />
  );
}

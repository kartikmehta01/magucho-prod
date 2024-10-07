'use client';

import TabberWithTitles from '@/components/TabberWithTitles';
import { ADMIN_ENDPOINTS } from 'constants/endpoints';
import Payouts from './Payouts';
import AllPayoutTable from './PayoutTable';
import { ROLES } from '@/features/authentication/types';
import TransactionPage from './AllTransaactionsTable/TransactionPage';
import { TransactionsTabEnum } from '../types';

const Transactions = ({ role }: { role: ROLES }) => {
  let tabs = [
    {
      label: 'All Transactions',
      id: TransactionsTabEnum.ALL_TRANSACTIONS,

      render: (): React.ReactNode => {
        return <TransactionPage role={role} />;
      },
    },
    {
      label: 'Payouts',
      id: TransactionsTabEnum.PAYOUTS,
      render: (): React.ReactNode => {
        return <AllPayoutTable role={role} />;
      },
    },
    {
      label: 'Create Payout',
      isVisible: role === ROLES.admin,
      id: TransactionsTabEnum.CREATE_PAYOUTS,
      render: (): React.ReactNode => {
        return <Payouts />;
      },
    },
  ];

  return (
    <TabberWithTitles
      title={'Transactions'}
      id="transactions"
      defaultActiveKey={TransactionsTabEnum.ALL_TRANSACTIONS}
      baseLink={`${ADMIN_ENDPOINTS.TRANSACTIONS.HOME}`}
      tabs={tabs}
    />
  );
};

export default Transactions;

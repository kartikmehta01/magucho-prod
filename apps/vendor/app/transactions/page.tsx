import 'assets/style/vendor-styles';

import Transactions from '@/features/admin/Transactions';
import { Metadata } from 'next';
import { ROLES } from '@/features/authentication/types';
export const metadata: Metadata = {
  title: 'Transactions',
  description: 'Magucho',
};
export default function TransactionPage() {
  return <Transactions role={ROLES.vendor} />;
}

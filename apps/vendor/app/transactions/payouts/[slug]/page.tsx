import 'assets/style/vendor-styles';

import SinglePayoutDetails from '@/features/admin/Transactions/Payouts/SinglePayoutDetails';
import { Metadata } from 'next';
import { ROLES } from '@/features/authentication/types';
export const metadata: Metadata = {
  title: 'Payout',
  description: 'Magucho',
};
export default function PayoutsDetailsPage() {
  return <SinglePayoutDetails role={ROLES.vendor} />;
}

import 'assets/style/vendor-styles';

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Refund Requests!',
  description: 'Magucho',
};
import RefundManagment from '@/features/Booking/RefundManagement';
import { ROLES } from '@/features/authentication/types';
export default function AssetManagment() {
  return <RefundManagment role={ROLES.vendor} />;
}

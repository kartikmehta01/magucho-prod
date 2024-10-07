import 'assets/style/vendor-styles';

import type { Metadata } from 'next';
import ReferralManagement from '@/features/referral/components/referralManagement';

export const metadata: Metadata = {
  title: 'Referrals',
  description: 'Magucho',
};

export default function AssetManagment() {
  return (
      <ReferralManagement />
  );
}

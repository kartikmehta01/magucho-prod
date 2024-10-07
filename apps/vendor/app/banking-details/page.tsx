import 'assets/style/vendor-styles';

import type { Metadata } from 'next';
import BankingDetails from '@/View/BankingDeatilsPage';

export const metadata: Metadata = {
  title: 'Banking Details || Magucho',
  description: 'Banking Details || Magucho',
};

export default function BankingDetailsPage() {
  return <BankingDetails />;
}

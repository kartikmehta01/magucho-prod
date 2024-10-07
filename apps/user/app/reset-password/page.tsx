import UserLandingPage from '@/View/UserLandingPage';
import 'assets/style/styles';

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Magucho',
  description: 'Magucho',
};

export default function resetPassword() {
  return <UserLandingPage />;
}

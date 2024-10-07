import 'assets/style/styles';

import type { Metadata } from 'next';
import Profile from '@/components/Profile/ProfileParentContainer';

export const metadata: Metadata = {
  title: 'Profile Page',
  description: 'Profile page',
};

export default function ProfilePage() {
  return <Profile />;
}

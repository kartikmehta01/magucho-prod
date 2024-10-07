import 'assets/style/styles';

import type { Metadata } from 'next';
import UserVerifyEmail from '@/components/UserVerifyEmail';

export const metadata: Metadata = {
  title: 'Magucho',
  description: 'Magucho | verify Email',
};

export default function VerifyEmail() {
  return <UserVerifyEmail />;
}

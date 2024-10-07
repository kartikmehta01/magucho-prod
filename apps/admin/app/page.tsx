'use client';

import 'assets/style/vendor-styles';

import Dashboard from '@/components/DashBoard';
import { ROLES } from '@/features/authentication/types';

export default function Home() {
  return (
    <>
      <Dashboard role={ROLES.admin} />
    </>
  );
}

import 'assets/style/vendor-styles';

import Dashboard from '@/components/DashBoard';
import { Metadata } from 'next/types';
import { ROLES } from '@/features/authentication/types';

export const metadata: Metadata = {
  title: 'Dashboard',
  description: 'Magucho',
};

export default function Home() {
  return (
    <>
      <div
        style={{
          width: '100%',
          height: 'calc(100vh - 110px)',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <Dashboard role={ROLES.vendor} />
      </div>
    </>
  );
}

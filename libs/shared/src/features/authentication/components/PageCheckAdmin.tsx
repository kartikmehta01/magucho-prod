import Sidebar from '@/features/vendor/components/Sidebar';
import { ADMIN_SIDE_BAR_DATA, STEPPER_DATA_ADMIN_WITH_KYB } from '@/constants';
import { usePathname, useSearchParams } from 'next/navigation';
import { ReactNode } from 'react';

interface PageCheckProps {
  children: ReactNode | null;
}

export default function PageCheckAdmin({ children }: PageCheckProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  if (searchParams?.get('kycstatus')) {
    return (
      <Sidebar
        wantStepper={pathname.includes('/vendor/registration')}
        SIDE_BAR_DATA={ADMIN_SIDE_BAR_DATA}
        STEPPER_DATA={STEPPER_DATA_ADMIN_WITH_KYB}
      />
    );
  }
  return children;
}

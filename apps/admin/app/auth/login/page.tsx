import 'assets/style/vendor-styles';

import LogIn from '@/features/authentication/components/LogIn';
import type { Metadata } from 'next';
import OnboardingLeft from '@/features/authentication/components/OnBoardingLeft';
import { ROLES } from '@/features/authentication/types';

export const metadata: Metadata = {
  title: 'Admin Login',
  description: 'Magucho',
};

export default function LoginPage() {
  return (
    <div className="main-onboarding-container">
      <OnboardingLeft />
      <LogIn role={ROLES.admin} />
    </div>
  );
}

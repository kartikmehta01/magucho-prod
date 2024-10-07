'use client';

import 'assets/style/vendor-styles';

import LogIn from '@/features/authentication/components/LogIn';
import OnboardingLeft from '@/features/authentication/components/OnBoardingLeft';
import { ROLES } from '@/features/authentication/types';

export default function LoginPage() {
  return (
    <div className="main-onboarding-container">
      <OnboardingLeft />
      <LogIn role={ROLES.vendor} />
    </div>
  );
}

import 'assets/style/vendor-styles';

import type { Metadata } from 'next';
import OnboardingLeft from '@/features/authentication/components/OnBoardingLeft';
import { ROLES } from '@/features/authentication/types';
import ResetPassword from '@/features/authentication/components/ResetPassword';

export const metadata: Metadata = {
  title: 'Set password Vendor',
  description: 'Magucho',
};

export default function NewPasswordPage() {
  return (
    <div className="main-onboarding-container">
      <OnboardingLeft />
      <ResetPassword role={ROLES.vendor} />
    </div>
  );
}

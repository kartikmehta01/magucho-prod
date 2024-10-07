import 'assets/style/vendor-styles';

import ForgotPassword from '@/features/authentication/components/ForgotPassword';
import type { Metadata } from 'next';
import OnboardingLeft from '@/features/authentication/components/OnBoardingLeft';
import { ROLES } from '@/features/authentication/types';

export const metadata: Metadata = {
  title: 'Forgot password Vendor',
  description: 'Magucho',
};

export default function ForgotPasswordPage() {
  return (
    <div className="main-onboarding-container">
      <OnboardingLeft />
      <ForgotPassword role={ROLES.vendor} />
    </div>
  );
}

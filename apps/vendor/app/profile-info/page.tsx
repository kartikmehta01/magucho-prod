import 'assets/style/vendor-styles';

import type { Metadata } from 'next';
import ProfileInfoSteps from '@/features/vendor/ProfileInfo';
import React from 'react';

export const metadata: Metadata = {
  title: 'Vendor',
  description: 'Magucho',
};

export default function ProfileInfoPage() {
  return (
    <div className="main-onboarding-container">
      <ProfileInfoSteps />
    </div>
  );
}

'use client';

import CustomImage from '@/elements/ImageWithPlaceholder';
import { LOGOBLACK } from '@/assets/images';
import LogInForm from '@/features/authentication/components/LogInForm';
import { ROLES } from '@/features/authentication/types';
import { memo } from 'react';

export function LogIn({ role }: { role: ROLES }) {
  return (
    <div className="right-section">
      <div className="onboarding-container">
        <div className="top-section">
          <div className="content">
            <CustomImage
              src={LOGOBLACK}
              alt="Logo"
              width={180}
              className="logo-vendor-login"
              height={100}
            />
            <div className="title mt-0">Hi, Welcome Back! 👋</div>
            <p className="sub-title">Hello again, you’ve been missed!</p>
          </div>
        </div>
        <div className="bottom-section">
          <LogInForm goToPage={true} role={role} />
        </div>
      </div>
    </div>
  );
}

export default memo(LogIn);

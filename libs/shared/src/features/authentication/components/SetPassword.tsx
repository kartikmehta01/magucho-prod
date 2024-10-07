'use client';

// eslint-disable-next-line @nx/enforce-module-boundaries
import { LogoutHandler } from 'lib/helper/functional';
import SetPasswordForm from './SetPasswordForm';
import { useEffect } from 'react';

const SetPassword = () => {
  useEffect(() => {
    window.addEventListener('beforeunload', () => LogoutHandler());
    return () =>
      window.removeEventListener('beforeunload', () => LogoutHandler());
  }, []);

  return (
    <div className="right-section">
      <div className="onboarding-container">
        <div className="top-section">
          <div className="content">
            <div className="title">Create New Password</div>
            <p className="sub-title">Please enter a valid Password</p>
          </div>
        </div>
        <div className="bottom-section">
          <SetPasswordForm />
        </div>
      </div>
    </div>
  );
};

export default SetPassword;

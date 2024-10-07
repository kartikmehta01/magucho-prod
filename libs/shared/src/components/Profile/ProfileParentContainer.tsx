'use client';

import { ProfilInfoTabs, tabsDetails } from './types';
import React from 'react';
import PersonalDetails from './components/PersonalDetails';
import ProfileParent from './components/ProfileParent';
import { SecurityDetails } from './components/SecurityDetails';
import UserKyc from './components/UserKyc';
import UserAddresses from '../UserAddresses';
import { ROLES } from '@/features/authentication/types';
import withAuth from 'hooks/withAuth';

const Profile = () => {
  const tabs: tabsDetails[] = [
    {
      label: 'Personal Details',
      id: ProfilInfoTabs.PERSONAL,
      render: (): React.ReactNode => {
        return <PersonalDetails />;
      },
    },
    {
      label: 'Password',
      id: ProfilInfoTabs.SECURITY,
      render: (): React.ReactNode => {
        return <SecurityDetails />;
      },
    },
    {
      label: 'Addresses',
      id: ProfilInfoTabs.SHIPPING,
      render: (): React.ReactNode => {
        return <UserAddresses role={ROLES.user} />;
      },
    },
    {
      label: 'Profile Verification (KYC)',
      id: ProfilInfoTabs.KYC,
      render: (): React.ReactNode => {
        return <UserKyc />;
      },
    },
  ];

  return (
    <div className="main-container">
      <div className="help-section">
        <div className="container profile-container">
          <div className="page-title-custom">My Profile</div>
          <div className="help-container">
            <ProfileParent tabs={tabs} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default withAuth(Profile);

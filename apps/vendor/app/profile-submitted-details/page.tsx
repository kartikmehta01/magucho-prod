import 'assets/style/vendor-styles';

import { Metadata } from 'next';
import { ROLES } from '@/features/authentication/types';
import React from 'react';
import VendorInfo from '@/components/VendorInfo';

export const metadata: Metadata = {
  title: 'Profile Submitted Details | Magucho',
  description: 'Magucho is a sharing platform!',
};

const ProfileSubmittedDetails = () => {
  return <VendorInfo role={ROLES.vendor} />;
};

export default ProfileSubmittedDetails;

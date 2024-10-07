import 'assets/style/vendor-styles';

import { Metadata } from 'next';
import { ROLES } from '@/features/authentication/types';
import React from 'react';
import VendorInfo from '@/components/VendorInfo';

export const metadata: Metadata = {
  title: 'Vendor Information | Magucho',
  description: 'Magucho is a sharing platform!',
};
const VendorInfoPage = () => {
  return <VendorInfo role={ROLES.admin} />;
};

export default VendorInfoPage;

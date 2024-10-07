import 'assets/style/vendor-styles';

import type { Metadata } from 'next';
// import AssetCreate from '@/features/vendor/components/AssestCreation/AssetCreate';
import VendorRegistration from '@/features/VendorCreation';

export const metadata: Metadata = {
  title: 'Vendor Registration | Magucho',
  description: 'Magucho is a sharing platform!',
};

export default function VendorReg() {
  return <VendorRegistration />;
}

import 'assets/style/vendor-styles';

import HeroSectionManagement from '@/features/admin/components/heroSectionManagement';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Hero Section',
  description: 'Magucho',
};

export default function RatingAttributeManagement() {
  return <HeroSectionManagement />;
}

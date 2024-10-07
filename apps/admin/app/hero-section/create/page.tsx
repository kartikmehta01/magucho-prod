import 'assets/style/vendor-styles';

import type { Metadata } from 'next';
import HeroSectionDetails from '@/features/admin/components/heroSectionManagement/HeroSectionDetails';
export const metadata: Metadata = {
  title: 'Hero Section',
  description: 'Magucho',
};

export default function CreateHeroSectionPage() {
  return <HeroSectionDetails />;
}

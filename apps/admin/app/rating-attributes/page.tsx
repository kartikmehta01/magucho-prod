import 'assets/style/vendor-styles';

import AttributeManagement from '@/features/rating/components/AttributesManagement';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Attributes Management',
  description: 'Magucho',
};

export default function RatingAttributeManagement() {
  return <AttributeManagement />;
}

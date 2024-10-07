import 'assets/style/vendor-styles';

import FaqManagement from '@/features/admin/components/faqManagement';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Faqs Management',
  description: 'Magucho',
};

export default function Faqs() {
  return <FaqManagement />;
}

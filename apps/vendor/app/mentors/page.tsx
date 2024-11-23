import 'assets/style/vendor-styles';

import type { Metadata } from 'next';
import MentorsManagement from '@/features/Mentors/MentorsPage';

export const metadata: Metadata = {
  title: 'Mentors || Magucho',
  description: 'Mentors || Magucho',
};

export default function MentorsPageWrapper() {
  return <MentorsManagement />;
}

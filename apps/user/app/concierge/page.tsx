import type { Metadata } from 'next';
import ConciergeView from '@/View/Concierge';

export const metadata: Metadata = {
  title: 'Magucho || Concierge',
  description: 'Magucho || Concierge',
};

export default function ConciergePage() {
  return <ConciergeView />;
}

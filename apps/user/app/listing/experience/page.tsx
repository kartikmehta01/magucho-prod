import 'assets/style/styles';

import ExperienceListing from './WithWraper';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Experience Listing',
  description: 'Magucho',
};

export default function ListingPage() {
  return <ExperienceListing />;
}

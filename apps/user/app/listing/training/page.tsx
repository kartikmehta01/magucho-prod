import 'assets/style/styles';

import type { Metadata } from 'next';
import TrainingListing from './WithWrapper';

export const metadata: Metadata = {
  title: 'Training Listing',
  description: 'Magucho',
};

export default function ListingPage() {
  return <TrainingListing />;
}

import 'assets/style/vendor-styles';

import BookedAssetDetails from '@/features/Booking/components/BookedAssetListing/BookedAssetDetails';
import type { Metadata } from 'next';
import { PageParmsSlug } from 'types/pagination';

export const metadata: Metadata = {
  title: 'Booking Details || Magucho',
  description: 'Magucho',
};

export default function MobileBookingDetails({ params }: PageParmsSlug) {
  return <BookedAssetDetails slug={params.slug} />;
}

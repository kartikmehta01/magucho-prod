import 'assets/style/vendor-styles';
import 'assets/style/styles';

import BookedAssetListing from '@/features/Booking/components/BookedAssetListing';
import type { Metadata } from 'next';
import { ROLES } from '@/features/authentication/types';

export const metadata: Metadata = {
  title: 'Bookings | Orders',
  description: 'Magucho',
};

export default function MobileBookingScreen() {
  return <BookedAssetListing role={ROLES.vendor} />;
}

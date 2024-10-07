import type { Metadata } from 'next';
import 'assets/style/styles';
import 'assets/style/vendor-styles';
import { ROLES } from '@/features/authentication/types';
import BookedAssetListing from '@/features/Booking/components/BookedAssetListing';

export const metadata: Metadata = {
  title: 'Magucho || Bookings',
  description: 'Magucho || Bookings',
};

export default function BookingListingPage() {
  return <BookedAssetListing role={ROLES.user} />;
}

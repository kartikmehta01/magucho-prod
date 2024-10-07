import '@/assets/style/vendor-styles';
import '@/assets/style/styles';

import BookingDetails from '@/View/UserBookingDetails';
import type { Metadata } from 'next';
import { PageParmsSlug } from 'types/pagination';

export const metadata: Metadata = {
  title: 'Booking Details || Magucho',
  description: 'Magucho',
};
const BookingDetailsPage = ({ params }: PageParmsSlug) => {
  return <BookingDetails slug={params.slug} />;
};

export default BookingDetailsPage;

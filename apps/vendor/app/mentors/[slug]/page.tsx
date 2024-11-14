import '@/assets/style/vendor-styles';
import { PageParmsSlug } from '@/types';
import { ROLES } from '@/features/authentication/types';
import BookingTable from '@/features/Booking/BookingsTable';
import { Metadata } from 'next';
import MentorBookings from '@/features/Mentors/MentorBookings';

export const metadata: Metadata = {
  title: 'Mentor Booking Details || Magucho',
  description: 'Magucho',
};

const VendorMentorBookingDetailsPage = ({ params }: PageParmsSlug) => {
  return <MentorBookings mentorId={params.slug} />;
};

export default VendorMentorBookingDetailsPage;

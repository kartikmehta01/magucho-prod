import 'assets/style/vendor-styles';
import 'assets/style/styles';
import type { Metadata } from 'next';
import ModifyBooking from '@/features/Booking/components/StartRide/ModifyBooking';

export const metadata: Metadata = {
  title: 'Modify Booking | Orders',
  description: 'Magucho',
};

export default function ModifyBookingComponent() {
  return <ModifyBooking />;
}

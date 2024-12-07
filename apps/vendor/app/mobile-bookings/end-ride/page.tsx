import 'assets/style/vendor-styles';
import 'assets/style/styles';
import type { Metadata } from 'next';
import { ROLES } from '@/features/authentication/types';
import CompleteRideComponent from '@/features/Booking/components/StartRide/CompleteRide';

export const metadata: Metadata = {
  title: 'End Drive | Orders',
  description: 'Magucho',
};

export default function EndDrive() {
  return <CompleteRideComponent role={ROLES.vendor} />;
}

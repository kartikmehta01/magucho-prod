import 'assets/style/vendor-styles';
import 'assets/style/styles';
import type { Metadata } from 'next';
import { ROLES } from '@/features/authentication/types';
import StartRideComponent from '@/features/Booking/components/StartRide';

export const metadata: Metadata = {
  title: 'Start Drive | Orders',
  description: 'Magucho',
};

export default function StartDrive() {
  return <StartRideComponent role={ROLES.vendor} />;
}

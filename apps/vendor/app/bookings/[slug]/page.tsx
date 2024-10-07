import '@/assets/style/vendor-styles';

import type { Metadata } from 'next';
import AdminVendorBookingDetails from '@/View/AdminVendorBookingDetails';
import { PageParmsSlug } from 'types/pagination';
import { ROLES } from '@/features/authentication/types';

export const metadata: Metadata = {
  title: 'Booking Details || Magucho',
  description: 'Magucho',
};
const VendorBookingDetailsPage = ({ params }: PageParmsSlug) => {
  return <AdminVendorBookingDetails slug={params.slug} role={ROLES.vendor} />;
};

export default VendorBookingDetailsPage;

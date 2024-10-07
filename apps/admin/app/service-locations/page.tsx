import 'assets/style/vendor-styles';

import type { Metadata } from 'next';
import ServiceLocationTable from '@/features/admin/components/serviceLocationTable';

export const metadata: Metadata = {
  title: 'Locations Management',
  description: 'Magucho',
};

export default function AdminServiceLocations() {
  return <ServiceLocationTable />;
}

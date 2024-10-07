import 'assets/style/vendor-styles';
import ConciergeTable from '@/features/admin/components/conciergeManagement/conciergeTable';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Magucho || Concierge Management',
  description: 'Magucho || Concierge Management',
};
const ConciergeManagementAdmin = () => {
  return <ConciergeTable />;
};

export default ConciergeManagementAdmin;

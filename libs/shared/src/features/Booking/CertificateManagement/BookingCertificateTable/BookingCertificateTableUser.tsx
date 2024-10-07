import { Table } from '@/components/Table';
import { CertificateTableHeaders } from './Column';
import { CertificateItem } from '../../types';

const BookingCertificateTableUser = ({ data }: { data: CertificateItem[] }) => {
  return <Table columns={CertificateTableHeaders} rows={data ?? []} />;
};

export default BookingCertificateTableUser;

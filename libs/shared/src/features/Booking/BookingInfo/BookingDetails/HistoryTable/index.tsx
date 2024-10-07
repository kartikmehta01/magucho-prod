import { HistoryTableHeaders } from './Column';
import LoadingSpinner from '@/components/LoadingSpinner';
import { Table } from '@/components/Table';
import { useGetBookingHistoryQuery } from '@/service/bookingApi';

const BookingHistoryTable = ({ bookingId }: { bookingId: string }) => {
  const { data, isLoading } = useGetBookingHistoryQuery(
    {
      id: bookingId,
    },
    {
      refetchOnMountOrArgChange: true,
    },
  );
  if (isLoading) {
    return <LoadingSpinner extraClass="listing-spinner" />;
  }
  return data && <Table columns={HistoryTableHeaders} rows={data} />;
};

export default BookingHistoryTable;

'use client';
import BookingHistoryTable from '../BookingDetails/HistoryTable';
import { bookingAPI } from '@/service/bookingApi';
import { BOOKING_REQUEST_HISTORY_TABLE } from 'constants/queryKey';
import { useAppDispatch } from 'hooks/storeHook';
import DropDown from './DropDown';

interface IHistoryTabPros {
  bookingId: string;
}

const HistoryTab = ({ bookingId }: IHistoryTabPros) => {
  const dispatch = useAppDispatch();

  const refetchBookingDetails = () => {
    dispatch(bookingAPI.util.invalidateTags([BOOKING_REQUEST_HISTORY_TABLE]));
  };

  return (
    <DropDown
      label={'View Booking History'}
      refetch={refetchBookingDetails}
      children={<BookingHistoryTable bookingId={bookingId} />}
    />
  );
};

export default HistoryTab;

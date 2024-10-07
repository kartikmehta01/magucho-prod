import { TableStatusText } from '@/components/Table/TableStatusText';
import {
  statusBackgroundColorMap,
  statusColorMap,
} from '../../constant/static';
import { bookingStatusColors } from 'constants/static';
import { BookingStatus } from '../../types';
import { APPLICATION_ENDPOINTS } from 'constants/endpoints';
import Icon from '@/components/Icon';
import Link from 'next/link';
interface IBookingStatusRenderer {
  status: string;
  paymentStatus: string;
  bookingId: string;
}
const BookingStatusRenderer = ({
  status,
  paymentStatus,
  bookingId,
}: IBookingStatusRenderer) => {
  if (status) {
    return (
      <div className="header-container">
        <h1 className="page-header">
          <span className="my-2 history-back-button">
            <Link className="m-2" href={APPLICATION_ENDPOINTS.BOOKINGS}>
              <Icon name="keyboard_backspace" width={18} height={18} />
            </Link>
          </span>
          {'Booking'} : {bookingId ?? ''}
        </h1>
        <div className="header-with-btn">
          <span>
            Payment{' '}
            <TableStatusText
              backgroundColor={
                statusBackgroundColorMap[paymentStatus as BookingStatus] ||
                bookingStatusColors.PENDING.backgroundColor
              }
              color={statusColorMap[paymentStatus as BookingStatus]}
              label={paymentStatus?.replace('_', ' ')}
            />
          </span>

          <span className="m-2">
            Booking{' '}
            <TableStatusText
              backgroundColor={
                statusBackgroundColorMap[status as BookingStatus] ||
                bookingStatusColors.PENDING.backgroundColor
              }
              color={statusColorMap[status as BookingStatus]}
              label={status?.replace('_', ' ')}
            />{' '}
          </span>
        </div>
      </div>
    );
  }
  return null;
};

export default BookingStatusRenderer;

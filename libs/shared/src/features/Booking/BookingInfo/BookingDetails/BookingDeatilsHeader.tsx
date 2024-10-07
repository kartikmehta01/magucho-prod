import {
  BookedAssetResp,
  BookingStatus,
  BookingStatusOptions,
} from '../../types';
import {
  generateLabel,
  statusBackgroundColorMap,
  statusColorMap,
} from '../../constant/static';

import { APPLICATION_ENDPOINTS } from 'constants/endpoints';
import Icon from '@/components/Icon';
import Link from 'next/link';
import { TableStatusText } from '@/components/Table/TableStatusText';
import { bookingStatusColors } from 'constants/static';

interface IBookingDetailsHeaderProps {
  bookingItem: BookedAssetResp;
  children: React.ReactNode;
  paymentStatus: string;
}

export const BookingDeatilsHeader = ({
  bookingItem,
  children,
  paymentStatus,
}: IBookingDetailsHeaderProps) => {
  return (
    <div className="booking-summery-container flex-row">
      <div className="d-flex flex-column">
        <span>{`Booked on ${generateLabel(
          bookingItem?.createdAt,
        )} |  Booking Number #${bookingItem.bookingNumber} `}</span>
        <span className="my-2 history-back-button">
          <Link href={APPLICATION_ENDPOINTS.BOOKINGS}>
            <Icon name="keyboard_backspace" width={18} height={18} />
            Go Back To Listing
          </Link>
        </span>
      </div>
      <div className="status-container">
        <span>
          Booking{'  '}
          <TableStatusText
            backgroundColor={
              statusBackgroundColorMap[bookingItem.status] ||
              bookingStatusColors.PENDING.backgroundColor
            }
            color={statusColorMap[bookingItem.status]}
            label={
              bookingStatusColors[bookingItem?.status].label ??
              bookingItem?.status
            }
          />
        </span>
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
      </div>
      {children}
    </div>
  );
};

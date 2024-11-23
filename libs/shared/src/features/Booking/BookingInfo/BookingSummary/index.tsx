import { BookedAssetResp } from '../../types';
import BookingAddress from './BookingAddress';
import { ROLES } from '@/features/authentication/types';
import SummaryTab from './BookingTabs/SummaryTab';

export enum BookingTabsEnum {
  Summary = 'SUMMARY',
  Details = 'DETAILS',
  DISPUTE_RESOLUTION = 'DISPUTE_RESOLUTION',
  Refunds = 'REFUNDS',
  Certificates = 'CERTIFICATES',
  FEEDBACK = "FEEDBACK",
}

const BookingCard = ({
  bookingItem,
  role,
}: {
  bookingItem: BookedAssetResp;
  role: ROLES;
}) => {
  return (
    <div className="tab-content">
      <div className="booking-detail-container">
        <BookingAddress bookingItem={bookingItem} />
        <SummaryTab bookingItem={bookingItem} />
      </div>
    </div>
  );
};

export default BookingCard;

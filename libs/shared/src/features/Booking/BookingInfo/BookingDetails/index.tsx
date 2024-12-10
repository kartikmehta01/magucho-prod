import { BookedAssetResp } from '../../types';
import { ROLES } from '@/features/authentication/types';
import SlotCard from './SlotCard';

export enum BookingTabsEnum {
  Summary = 'SUMMARY',
  Details = 'DETAILS',
}

const BookingDeatils = ({
  bookingItem,
  role,
}: {
  bookingItem: BookedAssetResp;
  role: ROLES;
}) => {
  return (
    <div className="position-relative">
      <div className="tab-content">
        <div className="booking-detail-container">
          <SlotCard
            assetImage={bookingItem?.assetPrimaryImage}
            role={role}
            bookingNumber={bookingItem.bookingNumber}
            assetType={bookingItem.assetType}
            schedule={bookingItem.schedule}
            assetName={bookingItem.assetName}
            bookingId={bookingItem.id}
            status={bookingItem?.status}
            shortDescription={bookingItem?.shortDescription}
            paymentStatus={bookingItem?.paymentStatus}
            bookingAmount={bookingItem?.total}
            companyName={bookingItem?.companyName}
            companyId={bookingItem?.companyId}
            isGstRegisteredVendor={bookingItem?.isGstRegisteredVendor}
            pickupTime={bookingItem?.pickupTime}
          />
        </div>
      </div>
    </div>
  );
};

export default BookingDeatils;

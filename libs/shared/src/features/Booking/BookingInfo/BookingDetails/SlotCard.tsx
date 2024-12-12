import { ADMIN_ENDPOINTS } from 'constants/endpoints';
import { AssestTypes } from '@/types';
import { BookedAssetSchedule } from '../../types';
import BookingActionButtons from '../BookingSummary/BookingActionButtons';
import BookingHistoryTable from './HistoryTable';
import ImageWithPlaceholder from '@/elements/ImageWithPlaceholder';
import Link from 'next/link';
import { ROLES } from '@/features/authentication/types';
import SlotInfo from '../UserBookingInfo/SlotInfo';
import { capitalizeFirstLetter } from 'lib/helper/functional';

interface ISlotCard {
  schedule: BookedAssetSchedule;
  assetType: AssestTypes;
  assetName: string;
  bookingId: string;
  status?: string;
  bookingNumber: string;
  shortDescription?: string;
  role: ROLES;
  startTime?: string;
  endTime?: string;
  assetImage?: string;
  paymentStatus?: string;
  companyName?: string;
  bookingAmount?: number;
  vendorId?: string;
  companyId?: string;
  isGstRegisteredVendor?: boolean;
  pickupTime?: string;
}

const SlotCard = ({
  assetType,
  schedule,
  assetName,
  bookingId,
  bookingNumber,
  role,
  shortDescription = '',
  status,
  startTime,
  paymentStatus,
  endTime,
  bookingAmount,
  assetImage,
  companyName,
  vendorId,
  companyId,
  isGstRegisteredVendor,
  pickupTime,
}: ISlotCard) => {
  return (
    <div className="booking-summery-container">
      <SlotInfo schedule={schedule} pickupTime={pickupTime} />
      <div className="invoice-section">
        <h4>{capitalizeFirstLetter(assetType)} Details</h4>
        <div className="image-with-text">
          <div className="image-container">
            <ImageWithPlaceholder
              src={assetImage ?? ''}
              alt="product"
              height={100}
              width={100}
            />
          </div>
          <div className="content m-1">
            <div className="assets-title">{assetName}</div>
            <div className="assets-des">{shortDescription}</div>
            {role === ROLES.admin && (
              <>
                <div>
                  <span className="assets-title">OrganisedBy : </span>
                  <Link
                    className="custom-assets-des"
                    href={`${ADMIN_ENDPOINTS.VENDOR_MANAGEMENT.INFO}?companyId=${companyId}`}
                  >
                    {companyName}
                  </Link>
                </div>
                {isGstRegisteredVendor !== undefined && (
                  <div>
                    <span className="assets-title">Vendor GST : </span>
                    <span className="custom-assets-des">
                      {isGstRegisteredVendor ? 'Available' : 'Not Available'}
                    </span>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
      <BookingActionButtons
        assetName={assetName}
        shortDescription={shortDescription}
        bookingId={bookingId}
        role={role}
        status={status}
        typeOfAsset={assetType}
        startTime={startTime}
        endTime={endTime}
        bookingNumber={bookingNumber}
        paymentStatus={paymentStatus}
        startDate={schedule.startDate}
        endDate={schedule.endDate}
        bookingAmount={bookingAmount}
      />
      <div className="invoice-section top-full-section">
        <h4>Booking History</h4>
        <BookingHistoryTable bookingId={bookingId} />
      </div>
    </div>
  );
};

export default SlotCard;

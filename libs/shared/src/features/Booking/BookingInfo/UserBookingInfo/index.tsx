import { BookedAssetResp, BookingStatus, RefundRequest } from '../../types';

import { AssestTypes } from '@/types';
import BookingActionButtons from '../BookingSummary/BookingActionButtons';
import { BookingAssetDetails } from '../BookingAssetDetails';
import { BookingDeatilsHeader } from '../BookingDetails/BookingDeatilsHeader';
import CertificateTab from './CertificateTab';
import HistoryTab from './HistoryTab';
import PolicyView from '../../components/RefundPolicy/PolicyView';
import { ROLES } from '@/features/authentication/types';
import RefundInfo from '../../BookingRefund/RefundInfo';
import RefundInfoSummaryUser from '../../BookingRefund/RefundInfoSummaryUser';
import SlotInfo from './SlotInfo';
import TopInfo from './TopInfo';
import { capitalizeFirstLetter } from 'lib/helper/functional';

const BookingInfoUser = ({
  bookingItem,
  bookingRefundItem,
}: {
  bookingItem: BookedAssetResp;
  bookingRefundItem?: RefundRequest;
}) => {
  return (
    <div className="booking-detail-container px-0">
      <div className="container">
        <h4>Booking Details</h4>
        <BookingDeatilsHeader
          paymentStatus={bookingItem?.paymentStatus}
          bookingItem={bookingItem}
        >
          <TopInfo bookingItem={bookingItem} />
        </BookingDeatilsHeader>

        <div className="booking-summery-container booking-summery-detail">
          <div className="invoice-section">
            <h4>
              {capitalizeFirstLetter(bookingItem?.assetType as string)} Details
            </h4>
            <BookingAssetDetails bookingItem={bookingItem} />
            <SlotInfo schedule={bookingItem?.schedule} pickupTime={bookingItem?.pickupTime} />
          </div>

          <BookingActionButtons
            assetName={bookingItem?.assetName ?? ''}
            shortDescription={bookingItem?.shortDescription ?? 'NA'}
            status={bookingItem?.status}
            role={ROLES.user}
            bookingNumber={bookingItem?.bookingNumber}
            bookingId={bookingItem?.id}
            typeOfAsset={bookingItem?.assetType}
            startDate={bookingItem?.schedule?.startDate}
            startTime={bookingItem?.schedule?.startTime}
            invoiceDate={bookingItem?.invoiceDate}
            endDate={bookingItem?.schedule?.endDate}
            endTime={bookingItem?.schedule?.endTime}
            paymentStatus={bookingItem?.paymentStatus}
            requestId={bookingRefundItem && bookingRefundItem?.id}
            disputeClosureDate={bookingItem?.closureDate}
            requestStatus={bookingRefundItem && bookingRefundItem?.status}
          />
        </div>
        <div className="booking-summery-container with-table">
          <div className="invoice-section">
            <h4>Cancellation Policy</h4>
            <PolicyView
              policyData={{
                id: undefined,
                nonRefundable: false,
                refundRemarks: bookingItem?.refundRemarks,
                refundPolicies: bookingItem?.refundPolicies,
              }}
              setShowAll={() => ''}
              showAll={true}
              isAlwaysShow={true}
            />
          </div>
        </div>
        <div className="booking-summery-container with-table">
          <RefundInfoSummaryUser
            status={bookingItem?.status}
            bookingAmount={bookingItem?.total}
            bookingNumber={bookingItem?.bookingNumber}
          />
        </div>

        <div className="booking-summery-container with-table">
          {bookingRefundItem && (
            <div className="invoice-section top-full-section filter-box full-width mb-4">
              <RefundInfo
                paymentStatus={bookingItem?.paymentStatus}
                bookingRefundItem={bookingRefundItem}
              />
            </div>
          )}
          <HistoryTab bookingId={bookingItem.id} />
        </div>
        {bookingItem?.status === BookingStatus.COMPLETED &&
          bookingItem.assetType === AssestTypes.TRAINING && (
            <CertificateTab bookingId={bookingItem.id} />
          )}
      </div>
    </div>
  );
};

export default BookingInfoUser;

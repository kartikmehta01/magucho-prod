import { BookingStatus, RefundRequestStatus } from '../../types';
import { useCallback, useState } from 'react';

import { AssestTypes } from '@/types';
import BookingDetailsActions from '../ActionButtons/BookingActions';
import { Button } from '@/React-Bootstrap';
import CalendarButton from '../ActionButtons/AddToCalender';
import Cancellation from '../ActionButtons/Cancellation';
import CreateRating from '@/features/rating/components/createRating';
import DisputeButton from '../ActionButtons/DisputeButton';
import GenerateQRcode from '@/features/QRcode/components/GenerateQRcode';
import { ROLES } from '@/features/authentication/types';
import RefundButton from '../ActionButtons/RefundButton';
import VendorCancellation from '../ActionButtons/VendorCancellation';
import {
  get24HourFormatedTime,
  isBookingStartDateTodayOrAfter,
} from 'lib/helper/functional';

interface IBookingActionButtons {
  role: ROLES;
  typeOfAsset: AssestTypes;
  assetName: string;
  shortDescription: string;
  bookingNumber: string;
  bookingId: string;
  status?: string;
  startDate?: string | Date;
  startTime?: string;
  endDate?: string | Date;
  endTime?: string;
  paymentStatus?: string;
  requestStatus?: string;
  requestId?: string;
  bookingAmount?: number;
  invoiceDate?: string;
  disputeClosureDate?: string;
}

const BookingActionButtons = ({
  role,
  typeOfAsset,
  bookingNumber,
  startDate,
  startTime,
  status,
  bookingId,
  endDate,
  endTime,
  assetName,
  shortDescription,
  paymentStatus,
  invoiceDate,
  requestId,
  bookingAmount,
  requestStatus,
  disputeClosureDate,
}: IBookingActionButtons) => {
  const [show, setShow] = useState(false);
  const handleClose = useCallback(() => setShow(false), []);
  const handleShow = useCallback(() => setShow(true), []);
  const BookingDetailsActionsComponent = useCallback(
    (status: BookingStatus | string) => {
      switch (status) {
        case BookingStatus.COMPLETED:
          return typeOfAsset === AssestTypes.EXPERIENCE ? false : true;
        case BookingStatus.CONFIRMED:
          return isBookingStartDateTodayOrAfter(startDate as string);
        case BookingStatus.STARTED:
        case BookingStatus.NO_SHOW:
          return true;
        default:
          return false;
      }
    },
    [typeOfAsset, startDate],
  );
  const isRefundable =
    (endDate || endTime) &&
    invoiceDate &&
    (status === BookingStatus.COMPLETED || status === BookingStatus.NO_SHOW) &&
    role === ROLES.user &&
    paymentStatus === BookingStatus.COMPLETED &&
    bookingId &&
    !requestStatus;
  return (
    <div className="btn-container">
      {role === ROLES.user && status === BookingStatus.CONFIRMED && (
        <div className="calendar-btn">
          <CalendarButton
            startTime={get24HourFormatedTime(startTime, true)}
            endTime={get24HourFormatedTime(endTime, true)}
            label={assetName}
            shortDescription={shortDescription}
            startDate={startDate}
            endDate={endDate}
          />
        </div>
      )}
      {role !== ROLES.admin && status === BookingStatus.COMPLETED && (
        <Button
          className="rem-text-dec"
          variant="outline-primary"
          onClick={handleShow}
        >
          Rate this {role === ROLES.vendor ? 'User' : 'Booking'}
        </Button>
      )}
      {role === ROLES.vendor &&
        status &&
        BookingDetailsActionsComponent(status) && (
          <BookingDetailsActions
            assetType={typeOfAsset}
            status={status}
            bookingId={bookingId}
          />
        )}
      {role === ROLES.vendor && status === BookingStatus.CONFIRMED && (
        <VendorCancellation
          bookingId={bookingId}
          bookingAmount={bookingAmount}
        />
      )}

      {role === ROLES.user && (startDate || startTime) && (
        <Cancellation
          status={status}
          bookingId={bookingId}
          startTime={startTime}
          startDate={startDate}
        />
      )}

      {isRefundable && (
        <RefundButton
          status={status}
          bookingId={bookingId}
          endTime={endTime}
          endDate={endDate}
          invoiceDate={invoiceDate}
        />
      )}

      {show && (
        <CreateRating
          handleClose={handleClose}
          show={show}
          bookingId={bookingId}
          bookingNumber={bookingNumber}
          typeOfAsset={typeOfAsset}
          isVendor={role === ROLES.user ? false : true}
        />
      )}
      {role === ROLES.user &&
        (requestStatus === RefundRequestStatus.ISSUE_CLOSED_WITH_REFUND ||
          requestStatus === RefundRequestStatus.ISSUE_CLOSED) && (
          <DisputeButton
            disputeClosureDate={disputeClosureDate}
            requestId={requestId}
          />
        )}

      <div className="qr-container">
        <GenerateQRcode
          name={`magucho_${bookingNumber}`}
          value={bookingNumber}
          isDownloadable
          scale={4}
        />
      </div>
    </div>
  );
};

export default BookingActionButtons;

import { useCallback, useState } from 'react';
import { Button } from 'react-bootstrap';
import CancelModalVendor from '../../BookingsTable/Modals/CancelModalVendor';
import { BookingStatusChangeBody } from '../../types';
import { useCancelBookingMutation } from '@/service/bookingApi';
import useResponse from 'hooks/useResponse';
import { BOOKING_ACTIONS_MODAL_CONTENT } from '../../constant/message';

const VendorCancellation = ({
  bookingAmount,
  bookingId,
  setRefetch,
}: {
  bookingAmount?: number;
  bookingId: string;
  setRefetch?: () => void;
}) => {
  const [open, setOpen] = useState<boolean>(false);
  const [cancelBooking, responseBookingCancel] = useCancelBookingMutation();
  const handleSuccessCallback = useCallback(() => {
    if (setRefetch) {
      setRefetch();
    }
    setOpen(false);
  }, [setRefetch]);
  const { isLoading } = useResponse({
    response: responseBookingCancel,
    ShowErrorToast: true,
    ShowSuccessToast: true,
    handleSuccessCallback: handleSuccessCallback,
  });
  const handleCanceBooking = useCallback(
    (bookingStatusBody: BookingStatusChangeBody): void => {
      if (bookingStatusBody && bookingId)
        cancelBooking({ ...bookingStatusBody, id: bookingId });
    },
    [bookingId],
  );

  return (
    <div>
      <Button variant="danger" onClick={() => setOpen(true)}>
        Cancel Booking
      </Button>{' '}
      <CancelModalVendor
        title={BOOKING_ACTIONS_MODAL_CONTENT.CANCELLED.title}
        content={BOOKING_ACTIONS_MODAL_CONTENT.CANCELLED.content}
        open={open}
        isLoading={isLoading}
        closeModal={() => setOpen(false)}
        setBookingStatusBody={handleCanceBooking}
        bookingAmount={bookingAmount}
      />
    </div>
  );
};

export default VendorCancellation;

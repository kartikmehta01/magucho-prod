import { BookingRefundBody, RefundRequestStatus } from '../../types';
import { useCallback, useEffect, useState } from 'react';

import { Button } from 'react-bootstrap';
import RefundModal from './RefundModal';
import { useRefundRequestsActionMutation } from '@/service/bookingApi';
import useResponse from 'hooks/useResponse';
import { checkInvoiceDateIsBeforeCurrentDate } from 'lib/helper/functional';

const DisputeButton = ({
  requestId,
  refetchRefundUser,
  disputeClosureDate,
}: {
  requestId?: string;
  refetchRefundUser?: () => void;
  disputeClosureDate?: string;
}) => {
  const [open, setOpen] = useState<boolean>(false);
  const [bookingRefundBody, setBookingRefundBody] =
    useState<BookingRefundBody>();
  const [updaterefundRequest, response] = useRefundRequestsActionMutation();
  const handleConfirmCallback = async () => {
    onClose();
    if (refetchRefundUser) {
      await refetchRefundUser();
    }
  };
  const { isLoading } = useResponse({
    response,
    ShowErrorToast: true,
    ShowSuccessToast: true,
    handleSuccessCallback: handleConfirmCallback,
    handleErrorCallback: handleConfirmCallback,
  });

  const onClose = useCallback(() => {
    setOpen(false);
  }, []);
  const isDisputeButtonAvailable = useCallback((disputeClosureDate: string) => {
    const isDisputeDateBeforeCurrentDate = checkInvoiceDateIsBeforeCurrentDate({
      invoiceDate: disputeClosureDate,
    });
    return isDisputeDateBeforeCurrentDate;
  }, []);
  useEffect(() => {
    if (bookingRefundBody && requestId) {
      updaterefundRequest({
        id: requestId,
        ...bookingRefundBody,
        status: RefundRequestStatus.DISPUTE_RAISED,
      });
    }
  }, [bookingRefundBody]);
  return (
    <>
      {disputeClosureDate && isDisputeButtonAvailable(disputeClosureDate) ? (
        <Button
          className="rem-text-dec"
          variant="danger"
          onClick={() => setOpen(true)}
        >
          Raise a Dispute
        </Button>
      ) : null}

      <RefundModal
        isLoading={isLoading}
        title={'Raise Dispute'}
        content={'Are you sure you want to raise the Dispute?'}
        open={open}
        setBookingRefundBody={setBookingRefundBody}
        closeModal={onClose}
      />
    </>
  );
};

export default DisputeButton;

import { BookingRefundBody, BookingStatus } from '../../types';
import { useCallback, useEffect, useState } from 'react';

import { Button } from 'react-bootstrap';
import { REFUND_MODAL_CONTENT } from '../../constant/message';
import RefundModal from './RefundModal';
import { checkInvoiceDateIsBeforeCurrentDate } from 'lib/helper/functional';
import { useBookingRefundRequestMutation } from '@/service/bookingApi';
import useResponse from 'hooks/useResponse';

const RefundButton = ({
  endDate,
  endTime,
  bookingId,
  invoiceDate,
  refetchRefundUser,
  status,
}: {
  endDate?: string | Date;
  endTime?: string | null;
  invoiceDate?: string | null;
  bookingId: string;
  status: BookingStatus;
  refetchRefundUser?: () => void;
}) => {
  const [isRefundable, setIsRefundable] = useState<boolean>(false);
  const [open, setOpen] = useState<boolean>(false);
  const [refundRequest, response] = useBookingRefundRequestMutation();
  const [bookingRefundBody, setBookingRefundBody] =
    useState<BookingRefundBody>();

  const onClose = useCallback(() => {
    setOpen(false);
  }, []);

  const handleConfirmCallback = () => {
    onClose();
    if (refetchRefundUser) refetchRefundUser();
  };

  const { isLoading } = useResponse({
    response,
    ShowErrorToast: true,
    ShowSuccessToast: true,
    handleSuccessCallback: handleConfirmCallback,
  });

  useEffect(() => {
    if ((endDate || endTime) && invoiceDate) {
      const isInvoiceDateBeforeCurrentDate =
        checkInvoiceDateIsBeforeCurrentDate({
          invoiceDate,
        });

      setIsRefundable(
        (status === BookingStatus.COMPLETED ||
          status === BookingStatus.NO_SHOW) &&
          isInvoiceDateBeforeCurrentDate,
      );
    }
  }, [endDate, endTime, invoiceDate]);

  useEffect(() => {
    if (bookingRefundBody) {
      refundRequest({ id: bookingId, ...bookingRefundBody });
    }
  }, [bookingRefundBody]);

  return (
    <>
      {isRefundable ? (
        <Button
          className="rem-text-dec"
          variant="danger"
          onClick={() => setOpen(true)}
        >
          Raise an Issue
        </Button>
      ) : null}
      <RefundModal
        isLoading={isLoading}
        title={REFUND_MODAL_CONTENT.title}
        content={REFUND_MODAL_CONTENT.content}
        open={open}
        setBookingRefundBody={setBookingRefundBody}
        closeModal={onClose}
      />
    </>
  );
};

export default RefundButton;

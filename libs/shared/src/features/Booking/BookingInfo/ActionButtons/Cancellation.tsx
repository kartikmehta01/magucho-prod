import React, { useEffect, useState } from 'react';

import { BookingStatus } from '../../types';
import { CANCLE_MODAL_CONTENT } from '../../constant/message';
import CancelModal from './CancelModal';
import { compareDateTimeWithCurrent } from 'lib/helper/functional';

const Cancellation = ({
  startDate,
  startTime,
  status,
  bookingId,
  setRefetch,
}: {
  startDate?: string | Date;
  startTime?: string | null;
  status?: string;
  bookingId: string;
  setRefetch?: () => void;
}) => {
  const [isCancellable, setIsCancellable] = useState<boolean>(false);
  const [open, setOpen] = useState<boolean>(false);
  useEffect(() => {
    if (startDate || startTime) {
      setIsCancellable(
        compareDateTimeWithCurrent({
          date: startDate as string,
          time: startTime as string,
          isBefore: false,
        }),
      );
    }
  }, [startDate, startTime]);
  const onClose = () => {
    setOpen(false);
  };
  return status === BookingStatus.CONFIRMED && isCancellable ? (
    <CancelModal
      open={open}
      bookingId={bookingId}
      onClose={onClose}
      title={CANCLE_MODAL_CONTENT.title}
      onButtonClick={() => setOpen(true)}
      content={CANCLE_MODAL_CONTENT.content}
    />
  ) : null;
};

export default Cancellation;

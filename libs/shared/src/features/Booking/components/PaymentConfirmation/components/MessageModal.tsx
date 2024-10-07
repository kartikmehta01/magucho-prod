import { RazorpayError, RazorpayResponse } from 'hooks/useRazorPay';

import { MESSAGE_MODAL_CONTENT } from '@/features/Booking/constant/message';
import Message from '@/Modals/Message';
import { Modal } from '@/React-Bootstrap';
import { PAYMENTFAILED } from '@/assets/images';
import { USER_MODAL_CONTENT } from 'constants/static';
import { VERIFIED_NORMAL } from '@/assets/images';
import { memo } from 'react';

interface MessageModalProps {
  show: boolean;
  handlePaymentSuccess: () => void;
  onCancel?: () => void;
  paymentError: RazorpayError | null;
  isPaymentSuccess: boolean;
  handleClearBooking: () => void;
  handleClose: () => void;
  handleRetry: () => void;
  isRetry?: boolean;
  isCancel?: boolean;
  paymentResponse: RazorpayResponse | null;
  bookingNumber?: string;
}
const MessageModal = memo(
  ({
    show,
    isRetry,
    handlePaymentSuccess,
    paymentError,
    isPaymentSuccess,
    handleClearBooking,
    handleClose,
    handleRetry,
    isCancel,
    onCancel,
    paymentResponse,
    bookingNumber,
  }: MessageModalProps) => {
    return (
      <Modal
        show={show}
        onHide={isPaymentSuccess ? handleClearBooking : handleClose}
        centered
      >
        <Message
          cancelButtonText={'Cancel Order'}
          onClose={isPaymentSuccess ? handleClearBooking : handleClose}
          buttonText={
            isPaymentSuccess
              ? MESSAGE_MODAL_CONTENT.ORDER
              : isRetry
                ? MESSAGE_MODAL_CONTENT.RETRY
                : ''
          }
          isSuccess={isPaymentSuccess}
          ImgPath={isPaymentSuccess ? VERIFIED_NORMAL : PAYMENTFAILED}
          onButtonClick={isPaymentSuccess ? handlePaymentSuccess : handleRetry}
          onCancel={isCancel ? onCancel : undefined}
          title={
            isPaymentSuccess
              ? USER_MODAL_CONTENT.SUCCESS.title
              : USER_MODAL_CONTENT.FAILURE.title
          }
          subText={
            isPaymentSuccess
              ? USER_MODAL_CONTENT.SUCCESS.subText +
                `${USER_MODAL_CONTENT.SUCCESS.extraaText} ${bookingNumber}`
              : paymentError?.reason === 'failed'
                ? USER_MODAL_CONTENT.FAILURE.subText.replace(
                    ':reason',
                    paymentError?.reason as string,
                  ) +
                  `${USER_MODAL_CONTENT.FAILURE.extraaText}${paymentError?.metadata?.payment_id}`
                : paymentError?.description ?? MESSAGE_MODAL_CONTENT.NO_REASON
          }
        />
      </Modal>
    );
  },
);

export default MessageModal;

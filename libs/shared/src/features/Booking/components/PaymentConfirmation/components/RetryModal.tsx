import Message from '@/Modals/Message';
import { Modal } from '@/React-Bootstrap';
import { PAYMENTFAILED } from '@/assets/images';
import { USER_MODAL_CONTENT } from 'constants/static';
import { memo } from 'react';

interface MessageModalProps {
  show: boolean;
  handleClose: (e?: any) => void;
}
const RetryModal = memo(({ show, handleClose }: MessageModalProps) => {
  return (
    <Modal show={show} onHide={handleClose}>
      <Message
        isSuccess={false}
        cancelButtonText="Close"
        onClose={handleClose}
        ImgPath={PAYMENTFAILED}
        title={USER_MODAL_CONTENT.PAYMENT_INITIATED.title}
        subText={USER_MODAL_CONTENT.PAYMENT_INITIATED.subText}
      />
    </Modal>
  );
});

export default RetryModal;

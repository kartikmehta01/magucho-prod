import { findTruthy, hasValidationRules } from 'lib/helper/functional';

import { BOOKING_REFUND_VALIDATION } from '../../constant/booking.validation';
import { BookingRefundBody } from '../../types';
import { ButtonTexts } from 'constants/static';
import ConfirmationModal from '@/components/ConfirmationModal';
import { Form } from '@/React-Bootstrap';
import TextArea from '@/elements/TextArea';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
interface RefundModalProps {
  title: string;
  content: string;
  open: boolean;
  isLoading?: boolean;
  setBookingRefundBody: (body: BookingRefundBody) => void;
  closeModal: () => void;
}
const RefundModal = ({
  title,
  content,
  open,
  isLoading = false,
  setBookingRefundBody,
  closeModal,
}: RefundModalProps) => {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(BOOKING_REFUND_VALIDATION),
    shouldFocusError: true,
  });

  useEffect(() => {
    setValue('message', '');
    reset({});
  }, [open]);

  const onSubmitHandler = handleSubmit((bodyData) => {
    setBookingRefundBody(findTruthy(bodyData) as BookingRefundBody);
  });

  return (
    <Form onSubmit={onSubmitHandler}>
      <ConfirmationModal
        disabled={isLoading}
        open={open}
        title={title}
        onClose={closeModal}
        content={content}
        YesButtonText={isLoading ? ButtonTexts.UPDATING : ButtonTexts.YES}
        onYes={onSubmitHandler}
        ReactElement={
          <TextArea
            name={'message'}
            label={'Message'}
            type={'text'}
            row={0}
            register={register}
            errors={errors}
            required={hasValidationRules('message', BOOKING_REFUND_VALIDATION)}
          />
        }
      />
    </Form>
  );
};

export default RefundModal;

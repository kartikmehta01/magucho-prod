import ConfirmationModal from '@/components/ConfirmationModal';
import { BookingStatusChangeBody } from '../../types';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { BOOKING_CANCELLATION_VALIDATION } from '../../constant/booking.validation';
import TextArea from '@/elements/TextArea';
import { useEffect } from 'react';
import { Form } from '@/React-Bootstrap';
import { ButtonTexts } from 'constants/static';
interface ActionModalProps {
  title: string;
  content: string;
  bookingAmount?: number;
  open: boolean;
  isLoading: boolean;
  setBookingStatusBody: (body: BookingStatusChangeBody) => void;
  closeModal: () => void;
}
const CancelModalVendor = ({
  title,
  content,
  open,
  setBookingStatusBody,
  closeModal,
  isLoading,
  bookingAmount,
}: ActionModalProps) => {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(BOOKING_CANCELLATION_VALIDATION),
    shouldFocusError: true,
  });

  useEffect(() => {
    if (open) {
      setValue('comments', '');
    }
  }, [open]);
  const onSubmitHandler = handleSubmit((bodyData) => {
    const newBodyData = { ...bodyData };
    setBookingStatusBody(newBodyData as BookingStatusChangeBody);
    reset({});
  });
  return (
    <Form onSubmit={onSubmitHandler}>
      <ConfirmationModal
        open={open}
        title={title}
        disabled={isLoading}
        onClose={() => {
          reset({});
          closeModal();
        }}
        onYes={onSubmitHandler}
        NoButtonText="Cancel"
        YesButtonText={isLoading ? ButtonTexts.CANCELLING : ButtonTexts.CONFIRM}
        content={content.replace(':bookingAmount', `${bookingAmount}`)}
        ReactElement={
          <>
            <p className="text-danger mt-2 mb-4">
              Note: The entire(100%) Booking Amount will be refunded to the
              user.
            </p>
            <TextArea
              name={'comments'}
              label={'Message'}
              placeholder="Message to the User"
              type={'text'}
              row={0}
              register={register}
              errors={errors}
              required={true}
            />
          </>
        }
      />
    </Form>
  );
};

export default CancelModalVendor;

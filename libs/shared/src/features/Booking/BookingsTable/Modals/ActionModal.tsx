import ConfirmationModal from '@/components/ConfirmationModal';
import { BookingActions, BookingStatusChangeBody } from '../../types';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { BOOKING_ACTION_VALIDATION } from '../../constant/booking.validation';
import TextArea from '@/elements/TextArea';
import CheckBox from '@/elements/CheckBox';
import { useEffect } from 'react';
import { Form } from '@/React-Bootstrap';
import { ButtonTexts } from 'constants/static';
import { findTruthy } from 'lib/helper/functional';
import Input from '@/elements/Input';
interface ActionModalProps {
  title: string;
  content: string;
  open: boolean;
  isLoading?: boolean;
  isCertificateModal?: boolean;
  pendingAction: BookingActions;
  setBookingStatusBody: (body: BookingStatusChangeBody) => void;
  closeModal: () => void;
}
const ActionModal = ({
  title,
  content,
  open,
  isCertificateModal = false,
  isLoading = false,
  setBookingStatusBody,
  closeModal,
  pendingAction,
}: ActionModalProps) => {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(BOOKING_ACTION_VALIDATION),
    shouldFocusError: true,
  });

  useEffect(() => {
    setValue('remarks', '');
    setValue('notify', false);
    if (isCertificateModal && !open) {
      setValue('isPublic', false);
      setValue('isDownloadable', false);
      setValue('isCertificate', false);
      setValue('fullName', '');
    }
    reset({});
    setValue('isCertificate', isCertificateModal);
  }, [open, isCertificateModal]);
  const onSubmitHandler = handleSubmit((bodyData) => {
    setBookingStatusBody(findTruthy(bodyData) as BookingStatusChangeBody);
  });

  return (
    <Form onSubmit={onSubmitHandler}>
      <ConfirmationModal
        disabled={isLoading}
        open={open}
        title={title}
        YesButtonText={
          isLoading && isCertificateModal
            ? ButtonTexts.CREATING
            : isLoading
            ? ButtonTexts.UPDATING
            : isCertificateModal
            ? ButtonTexts.CREATE
            : ButtonTexts.UPDATE
        }
        onClose={closeModal}
        content={content}
        onYes={onSubmitHandler}
        NoButtonText={'Close'}
        ReactElement={
          <>
            <TextArea
              name={'remarks'}
              label={'Remarks'}
              type={'text'}
              placeholder="Write remarks"
              row={0}
              register={register}
              errors={errors}
              required={false}
            />
            {!isCertificateModal &&
              pendingAction !== BookingActions.STARTED && (
                <CheckBox
                  register={register}
                  errors={errors}
                  id="notify"
                  name={'notify'}
                  label={'Notify User'}
                />
              )}
            {isCertificateModal && (
              <>
                <Input
                  label="Full Name"
                  name={'fullName'}
                  type={'text'}
                  placeholder="Enter Full Name"
                  register={register}
                  required={true}
                  errors={errors}
                />
              </>
            )}
          </>
        }
      />
    </Form>
  );
};

export default ActionModal;

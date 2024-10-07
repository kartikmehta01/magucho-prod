import React, { useCallback, useState } from 'react';

import { ButtonTexts } from 'constants/static';
import { CONFIRM_PAYMENT_VALIDATION } from '../../constant/transaction.validation';
import ConfirmationModal from '@/components/ConfirmationModal';
import { Form } from '@/React-Bootstrap';
import Input from '@/elements/Input';
import { PaymentTypeOptions } from '../../constant/static';
import { PayoutStatusType } from '@/features/admin/types';
import Select from '@/elements/Select';
import TextArea from '@/elements/TextArea';
import { hasValidationRules } from 'lib/helper/functional';
import { useForm } from 'react-hook-form';
import useResponse from 'hooks/useResponse';
import { useUpdatePayoutMutation } from '@/service/adminApiServices/transactionsManagement';
import { yupResolver } from '@hookform/resolvers/yup';

const ConfirmPaymentModal = ({
  id,
  setRefetch,
}: {
  id: string;
  setRefetch: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const {
    handleSubmit,
    register,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(CONFIRM_PAYMENT_VALIDATION),
    shouldFocusError: true,
  });
  const [updatePayoutStatus, response] = useUpdatePayoutMutation();
  const [open, setOpen] = useState<boolean>(false);
  const closeModal = useCallback(() => {
    setOpen(false);
    reset();
  }, [reset]);
  const { isLoading } = useResponse({
    response,
    ShowErrorToast: true,
    ShowSuccessToast: true,
    handleSuccessCallback: () => {
      closeModal();
      setRefetch(true);
    },
  });
  const onSubmitHandler = handleSubmit((bodyData) => {
    const newBodyData = {
      id,
      status: PayoutStatusType.PROCESSED,
      ...bodyData,
    };
    updatePayoutStatus({ body: newBodyData });
  });

  return (
    <>
      <span onClick={() => setOpen(true)}>Update Payment</span>
      <ConfirmationModal
        open={open}
        title={'Update Payment'}
        onNoClick={closeModal}
        onYes={onSubmitHandler}
        onClose={closeModal}
        disabled={isLoading}
        YesButtonText={isLoading ? ButtonTexts.UPDATING : ButtonTexts.YES}
        content=""
        ReactElement={
          <Form onSubmit={onSubmitHandler}>
            <Select
              name={'paymentMode'}
              label="Select Payment Mode"
              disabledOption=""
              defaultValue={''}
              register={register}
              errors={errors}
              options={PaymentTypeOptions}
              required={hasValidationRules(
                'paymentMode',
                CONFIRM_PAYMENT_VALIDATION,
              )}
            />
            <TextArea
              row={3}
              label="Payment Remarks / Reference Number"
              name="paymentRemarks"
              type={'text'}
              errors={errors}
              register={register}
              placeholder="Enter Payment Remarks / Reference Number"
              required={hasValidationRules(
                'paymentRemarks',
                CONFIRM_PAYMENT_VALIDATION,
              )}
            />
          </Form>
        }
      />
    </>
  );
};

export default ConfirmPaymentModal;

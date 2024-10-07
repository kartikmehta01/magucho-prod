import { BookingRefundActions, BookingRefundBody } from '../types';
import { Col, Form, Row } from '@/React-Bootstrap';
import {
  calculateAmountFromPercentage,
  hasValidationRules,
} from 'lib/helper/functional';
import { useCallback, useEffect, useState } from 'react';

import { BOOKING_REFUND_ACTION_VALIDATION } from '../constant/booking.validation';
import { ButtonTexts } from 'constants/static';
import ConfirmationModal from '@/components/ConfirmationModal';
import Input from '@/elements/Input';
import { ROLES } from '@/features/authentication/types';
import { RefundModalInutMessage } from '../constant/static';
import TextArea from '@/elements/TextArea';
import { useForm } from 'react-hook-form';
import { useRefundedPercentageQuery } from '@/service/bookingApi';
import { yupResolver } from '@hookform/resolvers/yup';

interface RefundActionModalProps {
  title: string;
  content: string;
  open: boolean;
  setBookingRefundBody: (body: BookingRefundBody) => void;
  closeModal: () => void;
  isApprovedModal: boolean;
  isSelectable?: boolean;
  isLoading?: boolean;
  isSuccess?: boolean;
  bookingAmount: number;
  role: ROLES;
  action?: BookingRefundActions;
  bookingId: string;
}
const RefundActionModal = ({
  title,
  content,
  open,
  bookingAmount = 0,
  setBookingRefundBody,
  closeModal,
  isApprovedModal = false,
  isLoading,
  action,
  isSuccess,
  bookingId,
  role,
}: RefundActionModalProps) => {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(BOOKING_REFUND_ACTION_VALIDATION),
    shouldFocusError: true,
  });
  const [percentage, setPercentage] = useState<number>(0);
  const [externalError, setExternalError] = useState<string>('');
  const [isApprove, setIsApprove] = useState<boolean>();
  const handleClear = useCallback(() => {
    setValue('isApprovedModal', '');
    setValue('message', '');
    setValue('percentageApproved', 0);
    setPercentage(0);
    reset({});
  }, []);
  const { data: refundedData } = useRefundedPercentageQuery(
    { bookingId },
    {
      skip: !bookingId,
    },
  );
  useEffect(() => {
    setIsApprove(isApprovedModal);
  }, [isApprovedModal]);
  useEffect(() => {
    if (isSuccess) {
      handleClear();
    }
  }, [isSuccess]);
  useEffect(() => {
    setValue('message', '');
    setValue('percentageApproved', 0);
    setValue('isApprovedModal', action);
    setExternalError('');
  }, [open, action]);
  useEffect(() => {
    if (isSuccess) {
      handleClear();
    }
  }, [isSuccess]);

  const onPercentageChange = useCallback(
    (percentageApproved: number) => {
      if (refundedData?.data) {
        const remainingPercentage =
          100 - refundedData?.data?.netRefundPercentage ?? 0;
        if (percentageApproved && percentageApproved > remainingPercentage) {
          setExternalError(RefundModalInutMessage);
          return;
        } else {
          setExternalError('');
        }
      }
    },
    [refundedData],
  );

  const onSubmitHandler = handleSubmit((bodyData) => {
    if (externalError) {
      return;
    }
    const { isApprovedModal, ...newBookingRefundBody } = bodyData;
    if (newBookingRefundBody) setBookingRefundBody(newBookingRefundBody);
  });
  return (
    <Form onSubmit={onSubmitHandler}>
      <ConfirmationModal
        open={open}
        title={title}
        disabled={
          isLoading ||
          (isApprove && refundedData?.data?.netRefundPercentage === 100)
        }
        YesButtonText={isLoading ? ButtonTexts.UPDATING : ButtonTexts.YES}
        onClose={() => {
          handleClear();
          closeModal();
        }}
        NoButtonText={'Cancel'}
        content={content.replace(':bookingAmount', `${bookingAmount}`)}
        onYes={onSubmitHandler}
        ReactElement={
          <>
            {role === ROLES.admin && (
              <div className="d-flex mt-4">
                <p>
                  Given Refund Percentage :{' '}
                  {refundedData?.data?.netRefundPercentage}
                </p>
                <p style={{ marginLeft: '40px' }}>
                  Given Refund Amount (INR) :{' '}
                  {refundedData?.data?.netRefundAmount}
                </p>
              </div>
            )}
            {isApprove ? (
              <Row className="mt-4">
                <Col>
                  <Input
                    disabled={refundedData?.data?.netRefundPercentage === 100}
                    name="percentageApproved"
                    errors={errors}
                    externalError={externalError}
                    placeholder="Enter a Refund Percentage"
                    type={'number'}
                    register={register}
                    label="Percentage"
                    onInput={(e: number) => {
                      onPercentageChange(e);
                      setPercentage(Number(e));
                    }}
                    required={true}
                  />
                </Col>
                <Col>
                  <p className="form-label">Refund Amount (INR) </p>
                  <p className="mt-4">
                    Rs.{' '}
                    {calculateAmountFromPercentage({
                      percentage: percentage,
                      total: bookingAmount,
                    })}
                  </p>
                </Col>
              </Row>
            ) : null}
            {refundedData?.data?.netRefundPercentage === 100 && isApprove && (
              <p className="text-danger mb-2">
                You cannot give any more refund, close dispute.
              </p>
            )}
            <TextArea
              disabled={
                isApprove && refundedData?.data?.netRefundPercentage === 100
              }
              name={'message'}
              label={'Message'}
              placeholder="Message to the User"
              type={'text'}
              row={0}
              register={register}
              errors={errors}
              required={hasValidationRules(
                'message',
                BOOKING_REFUND_ACTION_VALIDATION,
              )}
            />
          </>
        }
      />
    </Form>
  );
};

export default RefundActionModal;

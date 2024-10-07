import { DELETE, EDIT } from '@/assets/images';
import { PolicyDetail, RefundActions } from '@/features/vendor/types';
import {
  calculateMinMaxForRow,
  hasValidationRules,
} from 'lib/helper/functional';
import {
  createRefundPolicyUrls,
  deleteRefundPolicyUrls,
} from 'constants/static';
import { useCallback, useEffect, useState } from 'react';
import {
  useCreateRefundPolicyMutation,
  useDeleteRefundPolicyMutation,
  useUpdateRefundPolicyMutation,
} from '@/service/vendorApiServices/assetRefundPoilcy';

import { AssestTypes } from 'types/asset';
import { CONFIRMATION_BUTTON_REFUND_CONTENT } from '@/features/vendor/constants/static';
import { CREATE_ASSET_STEP_5 } from 'constants/vendor.validations';
import ConfirmationButton from '@/components/ConfirmationButton';
import { Form } from '@/React-Bootstrap';
import Icon from '@/components/Icon';
import ImageWithPlaceholder from '@/elements/ImageWithPlaceholder';
import Input from '@/elements/Input';
import { useForm } from 'react-hook-form';
import useResponse from 'hooks/useResponse';
import { validateInput } from '@/features/vendor/constants';
import { yupResolver } from '@hookform/resolvers/yup';

const RefundPolicyCard = ({
  item,
  assetId,
  index,
  setRefetch,
  typeOfAssest,
  policies,
}: {
  setRefetch: React.Dispatch<React.SetStateAction<boolean>>;
  typeOfAssest: AssestTypes;
  index: number;
  item?: PolicyDetail;
  policies: PolicyDetail[];
  assetId?: string;
}) => {
  const {
    setValue,
    handleSubmit,
    register,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(CREATE_ASSET_STEP_5),
    shouldFocusError: true,
  });
  const SuccessCallback = useCallback(() => {
    setRefetch(true);
  }, []);
  const [updateRefundPolicy, updateResponse] = useUpdateRefundPolicyMutation();
  const [createRefundPolicy, createResponse] = useCreateRefundPolicyMutation();
  const [deleteRefundPolicy, deleteResponse] = useDeleteRefundPolicyMutation();
  useResponse<PolicyDetail>({
    response: createResponse,
    ShowErrorToast: true,
    ShowSuccessToast: true,
    handleSuccessCallback: SuccessCallback,
  });
  useResponse<PolicyDetail>({
    response: deleteResponse,
    ShowErrorToast: true,
    ShowSuccessToast: true,
    handleSuccessCallback: SuccessCallback,
  });
  useResponse<PolicyDetail>({
    response: updateResponse,
    ShowErrorToast: true,
    ShowSuccessToast: true,
    handleSuccessCallback: SuccessCallback,
  });
  const [state, setState] = useState<RefundActions | string>(
    RefundActions.SAVE,
  );
  const [days, setDays] = useState<number>(item?.days ?? 0);
  const [hours, setHours] = useState<number>(item?.hours ?? 1);
  const [percentage, setPercentage] = useState<number>(item?.value ?? 1);
  const [open, setOpen] = useState<boolean>(false);
  const [isError, setIsError] = useState<{ state: boolean; message: string }>({
    state: false,
    message: '',
  });

  useEffect(() => {
    const { min, max } = calculateMinMaxForRow(policies, index);
    setIsError(validateInput({ min, max, days, hours, percentage }));
  }, [hours, days, percentage, policies, index, item]);

  const onSubmitHandler = handleSubmit((bodyData) => {
    const newBodyData = {
      ...bodyData,
      order: policies ? policies.length + 1 : 1,
      url:
        item && item?.id
          ? deleteRefundPolicyUrls[typeOfAssest].replace(':id', item.id)
          : createRefundPolicyUrls[typeOfAssest].replace(
              ':id',
              assetId as string,
            ),
    };
    if (item && item?.id) {
      const { order, ...updateBodyData } = newBodyData;
      updateRefundPolicy(updateBodyData);
    } else {
      createRefundPolicy(newBodyData);
    }
  });
  useEffect(() => {
    if (item && item.id) {
      setValue('days', item.days ?? 0);
      setValue('hours', item.hours ?? 1);
      setValue('value', item.value ?? 1);
    }
  }, [item]);
  const handleDelete = useCallback(
    (id?: string) => {
      if (id) {
        deleteRefundPolicy(
          deleteRefundPolicyUrls[typeOfAssest].replace(':id', id as string),
        );
      }
    },
    [typeOfAssest],
  );

  useEffect(() => {
    if (item && item.id) {
      setState(RefundActions.EDIT);
    } else {
      setState(RefundActions.SAVE);
    }
  }, [item]);

  return (
    <Form onSubmit={onSubmitHandler} className="refund-form-item">
      <li>
        <p className="inner-content">
          <span>
            Cancel your booking at least{' '}
            <Input
              preText={'If start date is'}
              label=""
              name={'days'}
              postText={'days &'}
              disabled={
                item && item.days >= 0 && state === RefundActions.EDIT
                  ? true
                  : false
              }
              register={register}
              errors={errors}
              onInput={(e: number) => setDays(Number(e ?? 0))}
              defaultValue={item?.days ?? 0}
              type={'number'}
              required={hasValidationRules('days', CREATE_ASSET_STEP_5)}
            />{' '}
            days and
            <Input
              label=""
              name={`hours`}
              postText={'hours away'}
              errors={errors}
              onInput={(e: number) => setHours(Number(e ?? 0))}
              disabled={
                item && item.hours >= 0 && state === RefundActions.EDIT
                  ? true
                  : false
              }
              type={'number'}
              min={0}
              defaultValue={item?.hours ?? 1}
              register={register}
              required={hasValidationRules('hours', CREATE_ASSET_STEP_5)}
            />
            hours before the start day and time to receive
            <Input
              label=""
              name={`value`}
              preText={'Return'}
              postText={'%'}
              errors={errors}
              onInput={(e: number) => setPercentage(Number(e ?? 0))}
              type={'number'}
              disabled={
                item && item.value >= 0 && state === RefundActions.EDIT
                  ? true
                  : false
              }
              register={register}
              defaultValue={item?.value ?? 1}
              required={hasValidationRules('value', CREATE_ASSET_STEP_5)}
            />{' '}
            % of your payment refund.
          </span>
          <div className="action-btns">
            <span
              className={`${
                isError.state ? 'disabled ' : ''
              } btn alternate-btn`}
              onClick={() => {
                if (item && item.id && state === RefundActions.EDIT) {
                  setState(RefundActions.SAVE);
                } else if (state === RefundActions.SAVE) {
                  onSubmitHandler();
                }
              }}
              style={{ float: 'right' }}
            >
              {state === RefundActions.EDIT ? (
                <ImageWithPlaceholder
                  src={EDIT}
                  height={20}
                  width={20}
                  alt="edit"
                />
              ) : (
                <span className="material-symbols-outlined">
                  <Icon name="done" height={18} width={18} />
                </span>
              )}
            </span>
            {item && item?.id && (
              <ConfirmationButton
                open={open}
                title={CONFIRMATION_BUTTON_REFUND_CONTENT.title}
                content={CONFIRMATION_BUTTON_REFUND_CONTENT.content}
                icon={DELETE}
                onClick={() => setOpen(true)}
                onYes={() => handleDelete(item.id)}
                onClose={() => setOpen(false)}
              />
            )}
          </div>
        </p>
      </li>
      <div className="text-danger error-message">
        {isError.state && isError.message}
      </div>
    </Form>
  );
};

export default RefundPolicyCard;

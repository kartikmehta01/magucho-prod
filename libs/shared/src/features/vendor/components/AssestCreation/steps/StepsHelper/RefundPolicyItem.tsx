import { memo, useCallback } from 'react';

import Input from '@/elements/Input';
import { PolicyDetail } from '@/features/vendor/types';

interface IRefundPolicyItemProps {
  item: PolicyDetail;
  register: any;
  errors: any;
}

const RefundPolicyItem = ({
  item,
  register,
  errors,
}: IRefundPolicyItemProps) => {
  const getErrorMessage = useCallback(() => {
    if (Array.isArray(errors?.policies)) {
      if (errors.policies[item.order - 1]) {
        if (errors.policies[item.order - 1]?.value?.message)
          return errors.policies[item.order - 1].value.message;
        if (errors.policies[item.order - 1]?.days?.message)
          return errors.policies[item.order - 1].days.message;
        if (errors.policies[item.order - 1]?.hours?.message)
          return errors.policies[item.order - 1].hours.message;
      }
      return '';
    }
    return '';
  }, [errors, item]);
  return (
    <li>
      <div className="inner-content">
        <span>
          The participants qualify for a{' '}
          <Input
            label=""
            name={`policies[${item.order - 1}].value`}
            register={register}
            type={'number'}
            required={true}
          />{' '}
          % refund if their booking is canceled at least
          <Input
            label=""
            type={'number'}
            name={`policies[${item.order - 1}].days`}
            register={register}
            required={true}
          />{' '}
          <strong>days</strong> and
          <Input
            label=""
            register={register}
            name={`policies[${item.order - 1}].hours`}
            type={'number'}
            min={0}
            required={true}
          />
          <strong>hours</strong> before the scheduled start time.
        </span>
      </div>
      {getErrorMessage() && (
        <div className="text-danger error-message">{getErrorMessage()}</div>
      )}
    </li>
  );
};

export default RefundPolicyItem;

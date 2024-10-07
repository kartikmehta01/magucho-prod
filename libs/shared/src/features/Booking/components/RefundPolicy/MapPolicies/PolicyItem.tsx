import { PolicyDetail } from '@/features/vendor/types';
import { memo } from 'react';

interface IPolicyItemProps {
  policy: PolicyDetail;
  index: number;
  isAlwaysShow?: boolean;
  showAll: boolean;
}

const PolicyItem = ({
  policy,
  index,
  isAlwaysShow,
  showAll,
}: IPolicyItemProps) => {
  if (index !== 0 && !(isAlwaysShow || showAll)) return null;
  return (
    <li>
      Cancel your booking at least{' '}
      <strong>
        {' '}
        {policy.days > 0 ? `${policy.days} ` : ''}
        {policy.days > 0 ? 'days' : ''}
      </strong>
      {policy.days > 0 && policy.hours > 0 && ' and '}
      <strong>
        {policy.hours > 0 && `${policy.hours} `}
        {policy.hours > 0 ? 'hours' : ''}
      </strong>{' '}
      before the start day and time to receive{' '}
      {/* {policy.hours > 0 && `${policy.hours} ${(<strong>hours</strong>)}`} before */}
      {policy.value === 100 ? (
        'full refund'
      ) : (
        <>
          <strong>{policy.value}%</strong> of your payment.
        </>
      )}
    </li>
  );
};

export default memo(PolicyItem);

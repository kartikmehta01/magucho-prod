import { PolicyDetail } from '@/features/vendor/types';
import PolicyItem from './PolicyItem';
import { useCallback } from 'react';

interface IMapPoliciesProps {
  policies: PolicyDetail[];
  showAll: boolean;
  setShowAll: (val: boolean) => void;
  isAlwaysShow?: boolean;
}

export default function MapPolicies({
  policies,
  showAll,
  setShowAll,
  isAlwaysShow = false,
}: IMapPoliciesProps) {
  const btnClick = useCallback(() => {
    setShowAll(!showAll);
  }, [showAll]);
  return (
    <ol>
      {policies.map((item, index) => (
        <PolicyItem
          key={item.order}
          policy={item}
          index={index}
          showAll={showAll}
          isAlwaysShow={isAlwaysShow}
        />
      ))}
      {policies.length > 1 && !isAlwaysShow && (
        <p
          className="link"
          onClick={btnClick}
          style={{ cursor: 'pointer', color: 'steelblue' }}
        >
          {showAll ? 'view less' : 'view more'}
        </p>
      )}
    </ol>
  );
}

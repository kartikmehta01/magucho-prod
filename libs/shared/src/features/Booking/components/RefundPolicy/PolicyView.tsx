import MapPolicies from './MapPolicies';
import { REFUND_HIGHLIGHT_MESSAGE } from '@/constants';
import { RefundPolicyResp } from '../../types';

const PolicyView = ({
  policyData,
  setShowAll,
  showAll,
  isAlwaysShow,
}: {
  policyData: RefundPolicyResp;
  setShowAll: (val: boolean) => void;
  isAlwaysShow?: boolean;
  showAll?: boolean;
}) => {
  return (
    <div className="info-new-container">
      {policyData?.refundPolicies &&
      policyData?.refundPolicies.length > 0 &&
      !policyData.nonRefundable ? (
        <>
          <p>Here are the rules for cancellations:</p>
          <MapPolicies
            policies={[...policyData.refundPolicies].sort(
              (a: any, b: any) => a.order - b.order,
            )}
            showAll={showAll ?? false}
            setShowAll={setShowAll}
            isAlwaysShow={isAlwaysShow}
          />
        </>
      ) : (
        <p>No refunds will be issued for cancellations.</p>
      )}
      {policyData?.refundRemarks && (
        <div className="refund-text">
          <strong className="me-1">Additional Remarks: </strong>
          <span className="text">{policyData?.refundRemarks}</span>
        </div>
      )}
      <div className="refund-text">
        <strong className="me-1">Note: </strong>
        <span className="text">{REFUND_HIGHLIGHT_MESSAGE}</span>
      </div>
    </div>
  );
};

export default PolicyView;

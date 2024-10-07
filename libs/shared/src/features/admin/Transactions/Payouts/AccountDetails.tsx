import { NOT_AVAILABLE_MESSAGE } from '../constant/static';
import { PayoutSummaryType } from '../../types';

const AccountDetails = ({
  accountHolder,
  accountNumber,
  accountType,
  bankName,
  ifscCode,
  isPrimary,
}: PayoutSummaryType) => {
  return (
    <div>
      <h4 className="summery-header mt-0">Account Details</h4>
      <div className="data-group">
        <div className="title">Account Holder Name</div>
        <div className="des outline">
          {accountHolder ?? NOT_AVAILABLE_MESSAGE}
        </div>
      </div>
      <div className="data-group">
        <div className="title">Account Number</div>
        <div className="des outline">
          {accountNumber ?? NOT_AVAILABLE_MESSAGE}
        </div>
      </div>
      <div className="data-group">
        <div className="title">Account Type</div>
        <div className="des outline">
          {accountType ?? NOT_AVAILABLE_MESSAGE}
        </div>
      </div>
      <div className="data-group">
        <div className="title">Bank Name </div>
        <div className="des outline">{bankName ?? NOT_AVAILABLE_MESSAGE}</div>
      </div>
      <div className="data-group">
        <div className="title">IFSC Code </div>
        <div className="des outline">{ifscCode ?? NOT_AVAILABLE_MESSAGE}</div>
      </div>
      <div className="data-group">
        <div className="title">Primary Account </div>
        <div className="des outline">
          {isPrimary
            ? 'Yes'
            : isPrimary === false
              ? 'No'
              : NOT_AVAILABLE_MESSAGE}{' '}
        </div>
      </div>
    </div>
  );
};

export default AccountDetails;

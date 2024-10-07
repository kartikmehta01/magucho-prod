import { RefundRequest, RefundRequestStatus } from '../types';

import { RefundRequestStatusLabels } from './RefundRequestTable/Column';
import { generateLabel } from '../constant/static';

interface IRefundInfo {
  bookingRefundItem: RefundRequest;
  paymentStatus?: string;
}
const RefundInfo = ({ bookingRefundItem }: IRefundInfo) => {
  return (
    <>
      <div className="invoice-section top-full-section issue-req-section">
        <h4 className="mb-4">Issue Request</h4>
        <p>
          <span>Issue Raised on</span>
          <span>
            {generateLabel(bookingRefundItem?.createdAt as string) ?? '-'}
          </span>
        </p>
        <p>
          <span>Last Updated on</span>
          <span>
            {generateLabel(bookingRefundItem?.updatedAt as string) ?? '-'}
          </span>
        </p>
        <p className="mt-2">
          <span> Request Status </span>
          <span>
            {RefundRequestStatusLabels[
              bookingRefundItem?.status as RefundRequestStatus
            ].label ?? '-'}
          </span>
        </p>
        {bookingRefundItem?.refundStatus && (
          <p className="mt-2">
            <span>Refund Status </span>
            <span>
              {bookingRefundItem?.refundStatus?.replace('_', ' ') ?? '-'}
            </span>
          </p>
        )}
        {bookingRefundItem?.requestNumber && (
          <p className="mt-2">
            <span>Request Number </span>
            <span>{bookingRefundItem?.requestNumber ?? '-'}</span>
          </p>
        )}
      </div>
      {bookingRefundItem?.message && (
        <div className="invoice-section top-full-section issue-req-section">
          <p className='w-100'>
            <span>Message</span>
            <span>{bookingRefundItem?.message ?? '-'}</span>
          </p>
        </div>
      )}
    </>
  );
};

export default RefundInfo;

import { IRefundResp } from '../../types';

const RefundInfoView = ({
  data,
  bookingAmount,
}: {
  data: IRefundResp[];
  bookingAmount: number;
}) => {
  const calculateItem = (data: IRefundResp[], key: keyof IRefundResp) => {
    const total = data?.reduce((acc: number, item: IRefundResp) => {
      if (item.status === 'PROCESSED' && typeof item[key] === 'number') {
        return (acc += Number(item[key]));
      }
      return acc;
    }, 0);
    return total;
  };

  return (
    <div className="top-full-section">
      <h4>Refund Information</h4>
      <p>
        <span>Booking Amount (INR)</span>
        <span>{bookingAmount}</span>
      </p>
      <p>
        <span>Total Amount Refunded (INR)</span>
        <span>{calculateItem(data, 'amountRefunded')?.toFixed(2) ?? '-'}</span>
      </p>
      <p>
        <span>Total Refund Percentage </span>
        <span>{calculateItem(data, 'refundPercentage') ?? '-'} %</span>
      </p>
    </div>
  );
};

export default RefundInfoView;

import {
  BookedAssetResp,
  BookingTotal,
  BookingTotalType,
} from '../../../types';
import { TofixedTheNumber, rateToPercentage } from 'lib/helper/functional';

import PdfDownloader from '@/components/PdfDownloader';

interface ISummaryTabProps {
  bookingItem: BookedAssetResp;
}

const SummaryTab = ({ bookingItem }: ISummaryTabProps) => {
  return (
    <div className="invoice-section">
      <p>
        <span className="w-50">Invoice No</span>
        <span className="w-50 text-end">
          <PdfDownloader
            title={bookingItem.invoiceNumber ?? 'Pending'}
            basePath={bookingItem?.invoiceBasePath ?? ''}
            fileName={bookingItem?.invoiceFileName ?? ''}
            className="download-link"
            aTitle={
              bookingItem?.invoiceBasePath && bookingItem?.invoiceFileName
                ? 'Download Invoice Pdf'
                : 'An invoice will be issued 7 days after your booking is complete.'
            }
          />
        </span>
      </p>
      <p>
        <span className="w-50">Booking No</span>

        <span className="w-50 text-end">
          <PdfDownloader
            title={bookingItem?.bookingNumber}
            basePath={bookingItem?.basePath ?? ''}
            fileName={bookingItem?.fileName ?? ''}
            className="download-link"
            aTitle={'Download Booking Pdf'}
          />
        </span>
      </p>
      {bookingItem.options.map((item) => (
        <p key={item.name}>
          <span className="w-50">
            {item.name} ({item.quantity} x {item.price})
          </span>
          <span className="w-50 text-end">₹{item.quantity * item.price}</span>
        </p>
      ))}
      {bookingItem?.bookingTotal?.map((item: BookingTotal) => {
        if (item.type === BookingTotalType.SUB_TOTAL) {
          return (
            <p key={item.type} className="strong">
              <span className="w-50">{item?.description}</span>
              <span className="w-50 text-end">
                ₹{TofixedTheNumber(item.amount as string)}
              </span>
            </p>
          );
        } else if (item.type === BookingTotalType.TAX) {
          return (
            <p key={item.type} className="strong">
              <span className="w-50">{`${item?.description} 
                (${rateToPercentage(item.rate)} %)
                 `}</span>
              <span className="w-50 text-end">
                ₹{TofixedTheNumber(item.amount as string)}
              </span>
            </p>
          );
        }
        return <div key={item.type} />;
      })}
      <h4 className="d-flex align-items-center justify-content-between mt-2">
        <span>Total Amount Paid</span>
        <span>₹{bookingItem.total}</span>
      </h4>
    </div>
  );
};

export default SummaryTab;

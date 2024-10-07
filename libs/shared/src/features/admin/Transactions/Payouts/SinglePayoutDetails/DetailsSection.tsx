import { GetDateInStringFormat } from 'lib/helper/functional';
import PdfDownloader from '@/components/PdfDownloader';
import React from 'react';

const DetailsSection = ({
  details,
  isFromDetails,
  ReactElement,
  invoiceNumber,
  invoiceBasePath,
  invoiceFileName,
  createdAt,
  updatedAt,
}: {
  details: { paymentMode: string; paymentRemarks: string };
  isFromDetails: boolean;
  ReactElement: React.ReactNode;
  invoiceNumber?: string;
  invoiceBasePath?: string;
  invoiceFileName?: string;
  createdAt?: string;
  updatedAt?: string;
}) => {
  return (
    <>
      <div className="summery-header with-btn">
        <span>Details</span>
        {isFromDetails && ReactElement ? (
          <button className="btn btn-outline-primary btn-sm">
            {ReactElement}
          </button>
        ) : null}
      </div>
      <div className="data-group">
        <div className="title">Payment Remarks </div>
        <div className="des outline">
          {details?.paymentRemarks ?? 'Not Available'}
        </div>
      </div>
      <div className="data-group">
        <div className="title">Payment Mode</div>
        <div className="des outline">
          {details?.paymentMode ?? 'Not Available'}
        </div>
      </div>
      <div className="data-group">
        <div className="title">Created On</div>
        <div className="des outline">{GetDateInStringFormat(createdAt)}</div>
      </div>
      <div className="data-group">
        <div className="title">Updated On</div>
        <div className="des outline">{GetDateInStringFormat(updatedAt)}</div>
      </div>
      <div className="data-group">
        <div className="title">Invoice</div>
        <div className="des outline">
          <PdfDownloader
            title={invoiceNumber ?? 'Pending'}
            basePath={invoiceBasePath ?? ''}
            fileName={invoiceFileName ?? ''}
            className="download-link"
            aTitle={
              invoiceBasePath && invoiceFileName
                ? 'Download Invoice Pdf'
                : 'An invoice will be issued 7 days after your booking is complete.'
            }
          />
        </div>
      </div>
    </>
  );
};

export default DetailsSection;

import { AdditionalDataPayoutdetails, TransactionViewItem } from '../../types';
import { useContext, useEffect, useState } from 'react';

import AccountDetails from './AccountDetails';
import { BankListingItem } from '@/features/BankingDetails/types';
import DetailsSection from './SinglePayoutDetails/DetailsSection';
import { PayoutContext } from './PayoutTable/PayoutContextProvider';
import SummerySectionPayout from './SinglePayoutDetails/SummerySectionPayout';

const PayoutDetails = ({
  transactions,
  additionalData,
  bankData,
  details,
  isFromDetails = false,
  ReactElement,
  isFromCreate,
  tds,
  netPay,
}: {
  transactions: TransactionViewItem[];
  additionalData: AdditionalDataPayoutdetails[];
  bankData?: BankListingItem;
  status?: string;
  details?: {
    paymentMode: string;
    paymentRemarks: string;
    invoiceNumber?: string;
    invoiceBasePath?: string;
    invoiceFileName?: string;
    updatedAt?: string;
    createdAt?: string;
  };
  isFromDetails?: boolean;
  isFromCreate?: boolean;
  ReactElement?: React.ReactNode;
  tds?: number;
  netPay?: number;
}) => {
  const [transactionData, setTransactionData] =
    useState<TransactionViewItem[]>();
  const context = useContext(PayoutContext);
  useEffect(() => {
    if (transactions && context && isFromDetails === false) {
      const filteredData = transactions?.filter((item: any) => {
        return context.allRows.find(
          (row) => item.id === row.id && item.transactionType === row.type,
        );
      });
      setTransactionData(filteredData);
    }
  }, [context, transactions, context?.allRows]);

  useEffect(() => {
    if (isFromDetails) {
      setTransactionData(transactions);
    }
  }, [isFromDetails]);
  return (
    transactionData && (
      <div>
        <div className="vendor-payout-container">
          <div className="summery-container">
            <div className="row">
              <SummerySectionPayout
                tds={tds}
                netPay={netPay}
                isFromCreate={isFromCreate}
                transactionData={transactionData ?? []}
                additionalData={additionalData ?? []}
              />
              <div className="col-md-4">
                {bankData && (
                  <AccountDetails
                    accountHolder={bankData?.accountHolder}
                    accountNumber={bankData?.accountNumber}
                    accountType={bankData?.accountType}
                    bankName={bankData?.bankName}
                    ifscCode={bankData?.ifscCode}
                    isPrimary={bankData?.isPrimary}
                  />
                )}

                {details && (
                  <DetailsSection
                    ReactElement={ReactElement}
                    details={details}
                    isFromDetails={isFromDetails}
                    invoiceBasePath={details.invoiceBasePath}
                    invoiceFileName={details.invoiceFileName}
                    invoiceNumber={details.invoiceNumber}
                    updatedAt={details.updatedAt}
                    createdAt={details.createdAt}
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  );
};

export default PayoutDetails;

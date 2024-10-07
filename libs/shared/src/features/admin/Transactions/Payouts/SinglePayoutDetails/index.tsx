'use client';

import { ADMIN_ENDPOINTS, VENDOR_ENDPOINTS } from 'constants/endpoints';
import { PayoutStatusType, TransactionsTabEnum } from '@/features/admin/types';
import { useEffect, useState } from 'react';

import ConfirmPaymentModal from './ConfirmPaymentModal';
import Icon from '@/components/Icon';
import Link from 'next/link';
import LoadingSpinner from '@/components/LoadingSpinner';
import PayoutDetails from '../PayoutDetails';
import { PayoutStatusLabels } from '../../constant/static';
import { ROLES } from '@/features/authentication/types';
import { TableStatusText } from '@/components/Table/TableStatusText';
import { useGetPayoutDetailsMutation } from '@/service/adminApiServices/transactionsManagement';
import { useParams } from 'next/navigation';
import useResponse from 'hooks/useResponse';

const SinglePayoutDetails = ({ role }: { role: ROLES }) => {
  const params = useParams();
  const [refetch, setRefetch] = useState<boolean>(false);
  const [getPayoutDetails, response] = useGetPayoutDetailsMutation();
  const { data } = useResponse({ response });

  useEffect(() => {
    if (refetch && params?.slug) {
      getPayoutDetails({ id: params.slug });
    }
  }, [refetch]);
  useEffect(() => {
    if (params?.slug) getPayoutDetails({ id: params?.slug });
  }, [params?.slug]);
  return (
    <>
      <div className="header-container">
        <h1 className="page-header">
          <Link
            href={
              role === ROLES.vendor
                ? VENDOR_ENDPOINTS.TRANSACTIONS.HOME +
                  '?activeTab=' +
                  TransactionsTabEnum.PAYOUTS
                : ADMIN_ENDPOINTS.TRANSACTIONS.HOME +
                  '?activeTab=' +
                  TransactionsTabEnum.PAYOUTS
            }
            className="material-symbols-outlined c-pointer"
          >
            <Icon name="keyboard_backspace" width={22} height={22} />
          </Link>{' '}
          Payout
        </h1>
        <div className="amount">
          <strong>₹ {data?.payout?.totalAmount ?? '-'}</strong>
          <span>
            {data && (
              <TableStatusText
                backgroundColor={
                  PayoutStatusLabels[data?.status as PayoutStatusType]
                    ?.backgroundColor
                }
                color={
                  PayoutStatusLabels[data?.status as PayoutStatusType]?.color
                }
                label={data?.status}
              />
            )}
          </span>
        </div>
      </div>
      <div className="tab-content">
        <div>
          {data ? (
            <PayoutDetails
              bankData={{
                accountHolder: data.payout?.accountHolder,
                accountType: data.payout?.accountType,
                accountNumber: data.payout?.accountNumber,
                isPrimary: data.payout?.isPrimary,
                ifscCode: data.payout?.ifscCode,
                bankName: data.payout?.bankName,
                id: data.payout?.id,
              }}
              status={data.status}
              details={{
                paymentMode: data.payout?.paymentMode,
                paymentRemarks: data.payout?.paymentRemarks,
                invoiceBasePath: data.payout?.invoiceBasePath,
                invoiceFileName: data.payout?.invoiceFileName,
                invoiceNumber: data.payout?.invoiceNumber,
                createdAt: data.payout?.createdAt,
                updatedAt: data.payout?.updatedAt,
              }}
              transactions={data?.payout?.transactions ?? []}
              additionalData={data?.additionalData ?? []}
              tds={data?.payout?.tds}
              netPay={data?.payout?.totalAmount}
              isFromDetails={true}
              ReactElement={
                role === ROLES.admin &&
                data?.payout?.status === PayoutStatusType.DRAFT ? (
                  <ConfirmPaymentModal
                    setRefetch={setRefetch}
                    id={params?.slug}
                  />
                ) : null
              }
            />
          ) : (
            <LoadingSpinner extraClass="listing-spinner" />
          )}
        </div>
      </div>
    </>
  );
};

export default SinglePayoutDetails;

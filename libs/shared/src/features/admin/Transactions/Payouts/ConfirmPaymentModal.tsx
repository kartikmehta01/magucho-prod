import { CalculateTDS, calculateTotalOfPayouts } from 'lib/helper/functional';
import { PaymentDetailsBody, TransactionsType } from '../../types';
import { useCallback, useContext, useState } from 'react';

import { BankListingItem } from '@/features/BankingDetails/types';
import { ButtonTexts } from 'constants/static';
import { CREATE_PAYOUT_MODAL_CONTENT } from '../constant/message';
import ConfirmationModal from '@/components/ConfirmationModal';
import { PayoutContext } from './PayoutTable/PayoutContextProvider';
import PayoutDetails from './PayoutDetails';
import { TransactionViewItem } from '../../types';
import { getIdsFromData } from '../constant/helper';
import { useCreatePayoutMutation } from '@/service/adminApiServices/transactionsManagement';
import useResponse from 'hooks/useResponse';
interface ConfirmPaymentModalProps {
  showSummary: boolean;
  companyId: string;
  data: TransactionViewItem[];
  bankData: BankListingItem;
  setShowSummary: React.Dispatch<React.SetStateAction<boolean>>;
  setRefetch: React.Dispatch<React.SetStateAction<boolean>>;
}
const ConfirmPayoutModal = ({
  showSummary,
  data,
  companyId,
  setShowSummary,
  bankData,
  setRefetch,
}: ConfirmPaymentModalProps) => {
  const context = useContext(PayoutContext);
  const [createPayout, response] = useCreatePayoutMutation();
  const handleSuccessCallBack = useCallback(() => {
    if (setShowSummary && setRefetch) {
      setShowSummary(false);
      context?.handleDeleteAll();
      setRefetch(true);
      closeModal();
    }
  }, [context]);
  const { isLoading } = useResponse({
    response,
    ShowSuccessToast: true,
    ShowErrorToast: true,
    handleSuccessCallback: handleSuccessCallBack,
  });
  const [isCreateButtonClicked, setIsCreateButtonClicked] =
    useState<boolean>(false);

  const closeModal = useCallback(() => {
    setShowSummary(false);
    setIsCreateButtonClicked(false);
  }, []);

  const handleConfirm = useCallback(() => {
    setIsCreateButtonClicked(true);
  }, []);
  const getNetAmount = useCallback((amount: number) => {
    const TDS = CalculateTDS(amount);
    const netAmount = amount - TDS;
    return netAmount ? Number(netAmount.toFixed(2)) : 0;
  }, []);
  const handleCreate = useCallback(() => {
    if (bankData && data && context && companyId) {
      const body: PaymentDetailsBody = {
        bookingIds: getIdsFromData({
          data: context?.allRows,
          type: TransactionsType.BOOKINGS,
        }),
        refundIds: getIdsFromData({
          data: context?.allRows,
          type: TransactionsType.REFUNDS,
        }),
        companyId: companyId,
        companyBankAccountId: bankData?.id,
        accountNumber: bankData?.accountNumber,
        ifscCode: bankData?.ifscCode,
      };
      createPayout({ body });
    }
  }, [bankData, companyId, data, context]);
  const handleGetFilteredData = useCallback(
    (data: TransactionViewItem[]) => {
      if (context && data) {
        const filteredData = data?.filter((item: any) => {
          return context.allRows.find(
            (row) => item.id === row.id && item.transactionType === row.type,
          );
        });
        return filteredData;
      }
      return [];
    },
    [context],
  );
  return (
    <ConfirmationModal
      disabled={isLoading}
      open={showSummary}
      title={
        isCreateButtonClicked
          ? CREATE_PAYOUT_MODAL_CONTENT.title
          : 'Create Payout'
      }
      content={
        isCreateButtonClicked
          ? CREATE_PAYOUT_MODAL_CONTENT.content.replace(
              ':total',
              `${getNetAmount(
                calculateTotalOfPayouts(
                  handleGetFilteredData(data),
                  'dueAmount',
                  'dueAmount',
                ),
              )}`,
            )
          : ''
      }
      onYes={isCreateButtonClicked ? handleCreate : handleConfirm}
      onNoClick={
        isCreateButtonClicked
          ? () => setIsCreateButtonClicked(false)
          : closeModal
      }
      onClose={
        isCreateButtonClicked
          ? () => setIsCreateButtonClicked(false)
          : closeModal
      }
      NoButtonText="Cancel"
      className={`${
        isCreateButtonClicked ? '' : 'user-info-modal big-modal-payout'
      }`}
      YesButtonText={
        isLoading
          ? ButtonTexts.CREATING
          : isCreateButtonClicked
            ? ButtonTexts.YES
            : ButtonTexts.CREATE_PAYOUT
      }
      ReactElement={
        !isCreateButtonClicked && (
          <PayoutDetails
            bankData={bankData}
            isFromDetails={false}
            isFromCreate={true}
            additionalData={handleGetFilteredData(data) as any}
            transactions={handleGetFilteredData(data) as any}
          />
        )
      }
    />
  );
};

export default ConfirmPayoutModal;

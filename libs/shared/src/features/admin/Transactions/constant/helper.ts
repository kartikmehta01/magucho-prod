import { BankListingItem } from '@/features/BankingDetails/types';
import { Row, TransactionViewItem } from '../../types';

export const getIdsFromData = ({
  data,
  type,
}: {
  data: Row[];
  type: string;
}): string[] => {
  return data?.reduce((acc: string[], item: Row) => {
    if (item.type === type) {
      acc.push(item.id);
    }
    return acc;
  }, []);
};

export const transformData = (PayoutData: TransactionViewItem[]) => {
  return PayoutData?.reduce((acc: any, item: TransactionViewItem) => {
    acc?.push({ id: item?.id, type: item?.transactionType });
    return acc;
  }, []);
};

export const getSingleBankDataFromList = (
  bankData: BankListingItem[],
  id: string,
) => {
  return bankData?.find((bank: BankListingItem) => bank.id === id);
};
export const findTheValueOfPrimaryAccount = (data: BankListingItem[]) => {
  const filteredData = data?.find((bank: BankListingItem) => bank.isPrimary);
  return filteredData?.id;
};

import { Table } from '@/components/Table';
import { ReferralHistoryHeader } from './Column';
import { ReferralHistoryItem } from '../referral/types';
import { APIS_ENDPOINTS } from 'constants/endpoints';
import { useEffect, useState } from 'react';
import { useGetReferralHistoryMutation } from '@/service/referralApi';
import { showToast } from '@/toast';
import LoadingSpinner from '@/components/LoadingSpinner';

const ReferralHistoryTable = ({ id }: { id?: string }) => {
  const [lisOfReferralHistory, setListofReferrallHistory] = useState<
    ReferralHistoryItem[] | undefined
  >([]);
  const [getListOfHistory, response] = useGetReferralHistoryMutation();
  useEffect(() => {
    if (id) {
      getListOfHistory({
        url: APIS_ENDPOINTS.referralHistory.replace(':id', id),
      });
    }
  }, [id]);

  useEffect(() => {
    if (response.isError) {
      if ('data' in response.error) {
        showToast(response.error?.data?.message, 'error');
      }
    }
    if (response.isSuccess) {
      setListofReferrallHistory(response?.data?.data);
    }
  }, [response]);

  if (response.isLoading) {
    return <LoadingSpinner extraClass="listing-spinner" />;
  }

  return (
    <div>
      {lisOfReferralHistory && (
        <Table columns={ReferralHistoryHeader} rows={lisOfReferralHistory} />
      )}
    </div>
  );
};

export default ReferralHistoryTable;

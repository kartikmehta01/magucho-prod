'use client';

import { ButtonTexts, VENDOR_MODAL_CONTENT } from 'constants/static';
import {
  ReferralFilters,
  ReferralRequestStatus,
  ReferralResp,
  SortOrder,
  TableFilterStoreType,
  TableSortValueType,
} from '@/types';
import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  useChangeRequestStatusMutation,
  useGetReferralsMutation,
} from '@/service/referralApi';

import ConfirmationModal from '@/components/ConfirmationModal';
import { ConvertToFiltersType } from '@/components/Table/TableFilters';
import PaginationList from '@/features/pagination/components/PaginationList';
import { REFERRAL_ACTION_CONTENT } from '../../constants';
import ReferralHistoryModal from '../modals/ReferralHistoryModal';
import { RequestsManagementAction } from '../../types';
import { Table } from '@/components/Table';
import { getHeaders } from './Column';
import { setPageLoader } from '@/segments/loading.Slice';
import { useAppDispatch } from 'hooks/storeHook';
import usePagination from '@/features/pagination/hooks/usePagination';
import useResponse from 'hooks/useResponse';

export default function RequestsTable() {
  const dispatch = useAppDispatch();
  const [request, setRequest] = useState<ReferralResp | null>(null);
  const [pendingAction, setPendingAction] = useState<RequestsManagementAction>(
    RequestsManagementAction.NONE,
  );
  const [changeRequestStatus, responseOfDel] = useChangeRequestStatusMutation();

  const [title, setTitle] = useState<string>('');
  const [content, setContent] = useState<string>('');
  const [showEdit, setShowEdit] = useState(false);
  const [sortTableFilter, setSortTableFilter] = useState<TableSortValueType>(
    {},
  );
  const [filterValue, setFilterValue] = useState<TableFilterStoreType>({});
  const [getReferrals, response] = useGetReferralsMutation();
  const onSortChange = (name: keyof ReferralResp, order: SortOrder) => {
    if (order === SortOrder.none) {
      setSortTableFilter({});
      return;
    }
    setSortTableFilter({ [name]: order });
  };
  const filterArgs = useMemo(() => {
    return {
      limit: 10,
      page: 1,
      requestStatus: ReferralRequestStatus.PENDING,
      ...(Object.keys(filterValue).length && {
        where: JSON.stringify(filterValue),
      }),
      ...(Object.keys(sortTableFilter).length && {
        sort: JSON.stringify([sortTableFilter]),
      }),
    };
  }, [filterValue, sortTableFilter]);
  const onFilterChange = (name: keyof ReferralResp, val: string) => {
    setFilterValue((prevData) => {
      const updatedData = { ...prevData };
      if (val === '' && updatedData?.hasOwnProperty(name)) {
        delete updatedData[name];
      } else if (val === 'true' || val === 'false') {
        updatedData[name] = val === 'true' ? true : false;
      } else {
        updatedData[name] = val;
      }
      return updatedData;
    });
  };
  const { pageInfo, setPageInfo, setFuncArgs, jump, prev, next } =
    usePagination<ReferralFilters>(getReferrals, filterArgs);
  useEffect(() => {
    setFuncArgs(filterArgs);
  }, [filterArgs]);
  const refetchList = useCallback(() => {
    getReferrals(filterArgs);
  }, [filterArgs]);
  const handleSuccessCallback = useCallback(() => {
    setPendingAction(RequestsManagementAction.NONE);
    refetchList();
  }, []);
  const { isLoading: isLoadingUpdate } = useResponse({
    response: responseOfDel,
    ShowErrorToast: true,
    ShowSuccessToast: true,
    handleSuccessCallback: handleSuccessCallback,
  });

  const handleAction = useCallback(
    (action: RequestsManagementAction, request: ReferralResp): void => {
      setPendingAction(action);
      setRequest(request);
      handleDetails(action);
    },
    [],
  );

  const handleDetails = (action: string) => {
    switch (action) {
      case RequestsManagementAction.APPROVE:
        setShowEdit(true);
        setTitle(REFERRAL_ACTION_CONTENT.APPROVE.title);
        setContent(REFERRAL_ACTION_CONTENT.APPROVE.content);
        break;
      case RequestsManagementAction.DENY:
        setTitle(REFERRAL_ACTION_CONTENT.DENY.title);
        setContent(REFERRAL_ACTION_CONTENT.DENY.content);
        break;
      default:
        break;
    }
  };

  const closeModal = useCallback(
    (): void => setPendingAction(RequestsManagementAction.NONE),
    [],
  );
  const { isLoading } = useResponse({
    response,
    ShowErrorToast: true,
    isResponseOnly: true,
    handleErrorCallback: () => {
      dispatch(setPageLoader(false));
    },
    handleSuccessCallback: () => {
      dispatch(setPageLoader(false));
    },
  });
  useEffect(() => {
    if (response?.data && response.data?.data) {
      setPageInfo(response.data.pageInfo);
    }
  }, [response]);

  const handlePendingAction = useCallback((): void => {
    if (pendingAction === RequestsManagementAction.DENY) {
      request?.id &&
        changeRequestStatus({
          id: request?.id,
          requestStatus: ReferralRequestStatus.REJECTED,
          assetType: request.assetType,
        });
    } else if (pendingAction === RequestsManagementAction.APPROVE) {
      request?.id &&
        changeRequestStatus({
          id: request?.id,
          requestStatus: ReferralRequestStatus.APPROVED,
          assetType: request.assetType,
        });
    }
  }, [pendingAction, request]);

  return (
    <div>
      <Table
        isLoading={isLoading}
        columns={getHeaders(refetchList)}
        rows={response?.data?.data ?? []}
        onAction={handleAction}
        onSortChange={onSortChange}
        onFilterChange={onFilterChange}
        sortFilter={sortTableFilter}
        appliedfilters={ConvertToFiltersType(filterValue)}
      />
      <ConfirmationModal
        title={title}
        content={content}
        open={pendingAction === RequestsManagementAction.DENY}
        onClose={closeModal}
        onYes={handlePendingAction}
      />
      {pageInfo?.totalCount &&
      pageInfo.currentPage &&
      pageInfo.totalPage > 1 ? (
        <PaginationList
          totalCount={pageInfo?.totalCount}
          limit={pageInfo?.limit}
          siblingCount={1}
          currentPage={pageInfo?.currentPage}
          totalPage={pageInfo.totalPage}
          onNext={next}
          onPageChange={jump}
          onPrev={prev}
        />
      ) : null}
      {pendingAction === RequestsManagementAction.APPROVE && request ? (
        <ConfirmationModal
          YesButtonText={
            isLoadingUpdate ? ButtonTexts.UPDATING : ButtonTexts.YES
          }
          disabled={isLoadingUpdate}
          title={title}
          content={content}
          open={showEdit}
          onClose={closeModal}
          onYes={handlePendingAction}
        />
      ) : (
        ''
      )}
      {pendingAction === RequestsManagementAction.VIEW_HISTORY && request ? (
        <ReferralHistoryModal
          id={request?.id}
          onClose={() => closeModal()}
          open={true}
          title={VENDOR_MODAL_CONTENT.REFERRALL_HISTORY.title}
        />
      ) : (
        ''
      )}
    </div>
  );
}

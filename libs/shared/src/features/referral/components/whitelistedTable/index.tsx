'use client';

import {
  ReferralFilters,
  ReferralRequestStatus,
  ReferralResp,
  ReferralSourceType,
  SortOrder,
  TableFilterStoreType,
  TableSortValueType,
} from '@/types';
import { useAppDispatch, useAppSelector } from '@/hooks';
import { useCallback, useEffect, useMemo, useState } from 'react';

import { ConvertToFiltersType } from '@/components/Table/TableFilters';
import { DeleteRenderer } from './DeleteRenderer';
import LoadingSpinner from '@/components/LoadingSpinner';
import PaginationList from '@/features/pagination/components/PaginationList';
import ReferralHistoryModal from '../modals/ReferralHistoryModal';
import { Table } from '@/components/Table';
import { VENDOR_MODAL_CONTENT } from 'constants/static';
import { WhitelistedManagementAction } from '../../types';
import { getWhitelistHeaders } from './Column';
import { setPageLoader } from '@/segments/loading.Slice';
import { useGetReferralsMutation } from '@/service/referralApi';
import usePagination from '@/features/pagination/hooks/usePagination';
import useResponse from 'hooks/useResponse';

export default function WhitelistedTable() {
  const { pageLoader } = useAppSelector((state) => state.loadingSlice);
  const dispatch = useAppDispatch();
  const [request, setRequest] = useState<ReferralResp>();
  const [getReferrals, response] = useGetReferralsMutation();
  const [pendingAction, setPendingAction] =
    useState<WhitelistedManagementAction>(WhitelistedManagementAction.NONE);
  const [sortTableFilter, setSortTableFilter] = useState<TableSortValueType>(
    {},
  );
  const [filterValue, setFilterValue] = useState<TableFilterStoreType>({});
  const onSortChange = (name: keyof ReferralResp, order: SortOrder) => {
    if (order === SortOrder.none) {
      setSortTableFilter({});
      return;
    }
    setSortTableFilter({ [name]: order });
  };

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
  const filterArgs = useMemo(() => {
    return {
      limit: 10,
      page: 1,
      source: ReferralSourceType.WHITELIST,
      requestStatus: ReferralRequestStatus.APPROVED,
      ...(Object.keys(filterValue).length && {
        where: JSON.stringify(filterValue),
      }),
      ...(Object.keys(sortTableFilter).length && {
        sort: JSON.stringify([sortTableFilter]),
      }),
    };
  }, [filterValue, sortTableFilter]);
  const { pageInfo, setPageInfo, setFuncArgs, jump, prev, next } =
    usePagination<ReferralFilters>(getReferrals, filterArgs);
  useEffect(() => {
    setFuncArgs(filterArgs);
  }, [filterArgs]);
  const closeModal = useCallback(
    (): void => setPendingAction(WhitelistedManagementAction.NONE),
    [],
  );
  const refetchList = useCallback(() => {
    getReferrals(filterArgs);
  }, [filterArgs]);
  const { isLoading } = useResponse({
    response,
    ShowErrorToast: true,
    handleErrorCallback: () => {
      dispatch(setPageLoader(false));
    },
    handleSuccessCallback: () => {
      dispatch(setPageLoader(false));
    },
    isResponseOnly: true,
  });
  const handleAction = useCallback(
    (action: WhitelistedManagementAction, request: ReferralResp): void => {
      setPendingAction(action);
      setRequest(request);
    },
    [],
  );
  useEffect(() => {
    if (response?.data && response.data?.data) {
      setPageInfo(response.data.pageInfo);
    }
  }, [response]);

  if (pageLoader) {
    return <LoadingSpinner extraClass="listing-spinner" />;
  }

  return (
    <div>
      <Table
        isLoading={isLoading}
        columns={getWhitelistHeaders(refetchList)}
        rows={response?.data?.data ?? []}
        onAction={handleAction}
        onSortChange={onSortChange}
        onFilterChange={onFilterChange}
        sortFilter={sortTableFilter}
        appliedfilters={ConvertToFiltersType(filterValue)}
      />
      {pendingAction === WhitelistedManagementAction.DELETE && (
        <DeleteRenderer
          setTableRefetch={refetchList}
          show={true}
          setShow={() => closeModal()}
          item={request as ReferralResp}
        />
      )}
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
      {pendingAction === WhitelistedManagementAction.VIEW_HISTORY && request ? (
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

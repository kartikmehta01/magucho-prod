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
import { useCallback, useEffect, useMemo, useState } from 'react';

import { ApprovedManagementAction } from '../../types';
import { ConvertToFiltersType } from '@/components/Table/TableFilters';
import PaginationList from '@/features/pagination/components/PaginationList';
import { ReferralApprovedHeader } from './Column';
import ReferralHistoryModal from '../modals/ReferralHistoryModal';
import RequestProfile from '../modals/RequestProfile';
import { Table } from '@/components/Table';
import { VENDOR_MODAL_CONTENT } from 'constants/static';
import { setPageLoader } from '@/segments/loading.Slice';
import { useAppDispatch } from 'hooks/storeHook';
import { useGetReferralsMutation } from '@/service/referralApi';
import usePagination from '@/features/pagination/hooks/usePagination';
import useResponse from 'hooks/useResponse';

export default function ApprovedTable() {
  const dispatch = useAppDispatch();
  const [request, setRequest] = useState<ReferralResp | null>(null);
  const [getReferrals, response] = useGetReferralsMutation();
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
  const filterArgs = useMemo(() => {
    return {
      limit: 10,
      page: 1,
      source: `${ReferralSourceType.REFERRAL},${ReferralSourceType.WEBSITE}`,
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
  const onFilterChange = (name: keyof ReferralResp, val: string) => {
    setFilterValue((prevData) => {
      const updatedData = { ...prevData };
      if (val === '' && updatedData.hasOwnProperty(name)) {
        delete updatedData[name];
      } else if (val === 'true' || val === 'false') {
        updatedData[name] = val === 'true' ? true : false;
      } else {
        updatedData[name] = val;
      }
      return updatedData;
    });
  };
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
      // setSaveClicked(false);
    }
  }, [response]);

  const [pendingAction, setPendingAction] = useState<ApprovedManagementAction>(
    ApprovedManagementAction.NONE,
  );
  const handleAction = useCallback(
    (action: ApprovedManagementAction, request: ReferralResp): void => {
      setPendingAction(action);
      setRequest(request);
    },
    [],
  );

  const closeModal = useCallback(
    (): void => setPendingAction(ApprovedManagementAction.NONE),
    [],
  );

  return (
    <div>
      <Table
        isLoading={isLoading}
        columns={ReferralApprovedHeader}
        rows={response?.data?.data ?? []}
        onAction={handleAction}
        onSortChange={onSortChange}
        onFilterChange={onFilterChange}
        sortFilter={sortTableFilter}
        appliedfilters={ConvertToFiltersType(filterValue)}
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
      {pendingAction === ApprovedManagementAction.VIEW && request ? (
        <RequestProfile req={request} show={true} handleClose={closeModal} />
      ) : (
        ''
      )}
      {pendingAction === ApprovedManagementAction.VIEW_HISTORY && request ? (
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

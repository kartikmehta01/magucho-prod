import { ADMIN_MODAL_CONTENT, ButtonTexts } from 'constants/static';
import {
  BaseFilter,
  FilterPrefix,
  PageInfo,
  SortOrder,
  TableFilterStoreType,
  TableSortValueType,
} from '@/types';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { RequestListingItem, RequestManagementAction } from '../../types';
import { useAppDispatch, useAppSelector } from 'hooks/storeHook';

import { ActionStateContext } from '@/components/Table/ActionContext';
import ConfirmationModal from '@/components/ConfirmationModal';
import { ConvertToFiltersType } from '@/components/Table/TableFilters';
import LoadingSpinner from '@/components/LoadingSpinner';
import PaginationList from '@/features/pagination/components/PaginationList';
import { Table } from '@/components/Table';
import { VendorRequestActionContext } from './VendorRequestActionContext';
import { getVendorRequestTableHeaders } from './Column';
import { setPageLoader } from '@/segments/loading.Slice';
import { useFilter } from 'context/FilterHook';
import { useGetFilteredRequestsMutation } from '@/service/adminApiServices/vendorManagement';
import usePagination from '@/features/pagination/hooks/usePagination';
import useResponse from 'hooks/useResponse';
import { useUpdateRequestStatusMutation } from '@/service/adminApiServices/vendorManagement';

const VendorRequestTable = () => {
  const [responsePageIfo, setResponsePageIfo] = useState<PageInfo>();

  const { sortFilter } = useFilter();

  const [requestData, setRequestData] = useState<RequestListingItem[]>([]);
  const { businessIndustryOptions } = useAppSelector(
    (state) => state.BusinessIndustrySlice,
  );

  const [request, setRequest] = React.useState<RequestListingItem | null>(null);
  const dispatch = useAppDispatch();
  const [pendingAction, setPendingAction] =
    React.useState<RequestManagementAction>(RequestManagementAction.NONE);
  const [title, setTitle] = useState<string>('');
  const [content, setContent] = useState<string>('');
  const [getFilteredRequests, response] = useGetFilteredRequestsMutation(); //Mutation that we can pass to pagination hook
  const [sortTableFilter, setSortTableFilter] = useState<TableSortValueType>(
    {},
  );
  const [filterValue, setFilterValue] = useState<TableFilterStoreType>({});

  const onSortChange = (name: keyof RequestListingItem, order: SortOrder) => {
    if (order === SortOrder.none) {
      setSortTableFilter({});
      return;
    }
    setSortTableFilter({ [name]: order });
  };

  const onFilterChange = (name: keyof RequestListingItem, val: string) => {
    setFilterValue((prevData) => {
      const updatedData = { ...prevData };
      if (
        (val === FilterPrefix || val === '') &&
        updatedData.hasOwnProperty(name)
      ) {
        delete updatedData[name];
      } else if (val === 'true' || val === 'false') {
        updatedData[name] = val === 'true' ? true : false;
      } else {
        updatedData[name] = val;
      }

      return updatedData;
    });
  };

  // Memorizing the arguments
  const filterArgs = useMemo(() => {
    return {
      limit: 10,
      page: 1,
      ...(Object.keys(filterValue).length && {
        where: JSON.stringify(filterValue),
      }),
      ...(Object.keys(sortTableFilter).length && {
        sort: JSON.stringify([sortTableFilter]),
      }),
    };
  }, [sortFilter, filterValue, sortTableFilter]);

  //using pagination Hook
  const { setPageInfo, setFuncArgs, next, jump, prev } =
    usePagination<BaseFilter>(getFilteredRequests, filterArgs); // Pagination Hook returns

  //set arguments when filter changes
  useEffect(() => {
    setFuncArgs(filterArgs);
  }, [sortFilter, filterValue, sortTableFilter]);
  const [updateRequestStatus, responseForUpdate] =
    useUpdateRequestStatusMutation();
  //Page Loader
  const { pageLoader } = useAppSelector((state) => state.loadingSlice);
  const { data, isLoading } = useResponse({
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
    if (data?.data) {
      setPageInfo(data.data.pageInfo);
      setResponsePageIfo(data.data?.pageInfo);
      setRequestData(data.data.data);
    }
  }, [data]);
  const handleSuccessCallBack = useCallback(() => {
    getFilteredRequests(filterArgs);
    setPendingAction(RequestManagementAction.NONE);
  }, [filterArgs]);
  const { isLoading: isLoadingUpdate } = useResponse({
    response: responseForUpdate,
    ShowErrorToast: true,
    ShowSuccessToast: true,
    handleSuccessCallback: handleSuccessCallBack,
  });

  const handleAction = useCallback(
    (action: RequestManagementAction, request: RequestListingItem): void => {
      setPendingAction(action);
      setRequest(request);
      handleDetails(action);
    },
    [],
  );
  const closeModal = useCallback(
    (): void => setPendingAction(RequestManagementAction.NONE),
    [],
  );

  const handleDetails = (action: string) => {
    switch (action) {
      case RequestManagementAction.NONE:
        break;
      case RequestManagementAction.APPROVE_REQUEST:
        setTitle(ADMIN_MODAL_CONTENT.APPROVE_REQUEST.title);
        setContent(ADMIN_MODAL_CONTENT.APPROVE_REQUEST.content);
        break;
      case RequestManagementAction.DENY_REQUEST:
        setTitle(ADMIN_MODAL_CONTENT.DENY_REQUEST.title);
        setContent(ADMIN_MODAL_CONTENT.DENY_REQUEST.content);
        break;
      case RequestManagementAction.SEND_INVITE:
        setTitle(ADMIN_MODAL_CONTENT.SEND_INVITE.title);
        setContent(ADMIN_MODAL_CONTENT.SEND_INVITE.content);
        break;
      case RequestManagementAction.RESEND_INVITE:
        setTitle(ADMIN_MODAL_CONTENT.RESEND_INVITE.title);
        setContent(ADMIN_MODAL_CONTENT.RESEND_INVITE.content);
        break;
      default:
        break;
    }
  };

  const handlePendingAction = useCallback((): void => {
    switch (pendingAction) {
      case RequestManagementAction.NONE:
        break;
      case RequestManagementAction.APPROVE_REQUEST:
        updateRequestStatus({ id: request?.id, status: pendingAction });
        break;
      case RequestManagementAction.SEND_INVITE:
        updateRequestStatus({ id: request?.id, status: pendingAction });
        break;
      case RequestManagementAction.RESEND_INVITE:
        updateRequestStatus({
          id: request?.id,
          status: RequestManagementAction.SEND_INVITE,
        });
        break;
      case RequestManagementAction.DENY_REQUEST:
        updateRequestStatus({ id: request?.id, status: pendingAction });
        break;
      default:
        break;
    }
  }, [pendingAction, request]);

  if (pageLoader) {
    return <LoadingSpinner extraClass="listing-spinner" />;
  }

  return (
    <div>
      <ActionStateContext.Provider value={new VendorRequestActionContext()}>
        <Table
          isLoading={isLoading}
          columns={getVendorRequestTableHeaders(businessIndustryOptions)}
          rows={requestData}
          onAction={handleAction}
          onSortChange={onSortChange}
          onFilterChange={onFilterChange}
          sortFilter={sortTableFilter}
          appliedfilters={ConvertToFiltersType(filterValue)}
        />

        {responsePageIfo && responsePageIfo.totalPage > 1 && (
          <PaginationList
            totalCount={responsePageIfo?.totalCount}
            limit={responsePageIfo?.limit}
            siblingCount={1}
            currentPage={responsePageIfo?.currentPage}
            totalPage={responsePageIfo.totalPage}
            onNext={next}
            onPageChange={jump}
            onPrev={prev}
          />
        )}

        <ConfirmationModal
          YesButtonText={
            isLoadingUpdate ? ButtonTexts.UPDATING : ButtonTexts.YES
          }
          disabled={isLoadingUpdate}
          title={title}
          content={content}
          open={
            pendingAction === RequestManagementAction.DENY_REQUEST ||
            pendingAction === RequestManagementAction.APPROVE_REQUEST ||
            pendingAction === RequestManagementAction.RESEND_INVITE ||
            pendingAction === RequestManagementAction.SEND_INVITE
          }
          onClose={closeModal}
          onYes={handlePendingAction}
        />
      </ActionStateContext.Provider>
    </div>
  );
};

export default VendorRequestTable;

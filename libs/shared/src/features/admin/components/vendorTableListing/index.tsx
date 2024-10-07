import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { setPageLoader } from '@/segments/loading.Slice';
import { useAppDispatch, useAppSelector } from 'hooks/storeHook';
import { useFilter } from 'context/FilterHook';
import usePagination from '@/features/pagination/hooks/usePagination';
import { BaseFilter } from 'types/asset';
import PaginationList from '@/features/pagination/components/PaginationList';
import LoadingSpinner from '@/components/LoadingSpinner';
import {
  useGetFilteredVendorsMutation,
  useUpdateVendorStatusMutation,
} from '@/service/adminApiServices/vendorManagement';
import {
  PageInfo,
  SortOrder,
  TableSortValueType,
  FilterPrefix,
  TableFilterStoreType,
} from '@/types';
import ConfirmationModal from '@/components/ConfirmationModal';
import { ActionStateContext } from '@/components/Table/ActionContext';
import { Table } from '@/components/Table';
import { VendorListActionContext } from './VendorListActionContext';
import { VendorListingItem, VendorManagementAction } from '../../types';
import { getVendorTableHeaders } from './Column';
import { ADMIN_MODAL_CONTENT, ButtonTexts } from 'constants/static';
import { ConvertToFiltersType } from '@/components/Table/TableFilters';
import useResponse from 'hooks/useResponse';
import { showToast } from '@/toast';
import { useGetBusinessIndustryOptionsQuery } from '@/service/vendorApiServices/vendorCompanies';
import {
  removeBusinessIndustry,
  setBusinessIndustry,
} from '@/segments/businessIndustry.slice';

const VendorTableListing = () => {
  const [responsePageIfo, setResponsePageIfo] = useState<PageInfo>();

  const { sortFilter } = useFilter();

  //For holding Trainiing List

  const [vendorData, setVendorData] = useState<VendorListingItem[]>([]);

  const [vendorItem, setVendorItem] = React.useState<VendorListingItem | null>(
    null,
  );
  const dispatch = useAppDispatch(); // Using for loader
  const { businessIndustryOptions } = useAppSelector(
    (state) => state.BusinessIndustrySlice,
  );
  const [pendingAction, setPendingAction] =
    React.useState<VendorManagementAction>(VendorManagementAction.NONE);
  const [title, setTitle] = useState<string>('');
  const [content, setContent] = useState<string>('');
  const [getFilteredVendors, response] = useGetFilteredVendorsMutation();

  // Table Filter Logic

  const [sortTableFilter, setSortTableFilter] = useState<TableSortValueType>(
    {},
  );
  const [filterValue, setFilterValue] = useState<TableFilterStoreType>({});

  const onSortChange = (name: keyof VendorListingItem, order: SortOrder) => {
    if (order === SortOrder.none) {
      setSortTableFilter({});
      return;
    }
    setSortTableFilter({ [name]: order });
  };

  const onFilterChange = (name: keyof VendorListingItem, val: string) => {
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
    usePagination<BaseFilter>(getFilteredVendors, filterArgs); // Pagination Hook returns

  //set arguments when filter changes
  useEffect(() => {
    setFuncArgs(filterArgs);
  }, [sortFilter, filterValue, sortTableFilter]);
  const [updateVendorStatus, responseForUpdate] =
    useUpdateVendorStatusMutation();
  //Page Loader
  const { pageLoader } = useAppSelector((state) => state.loadingSlice);
  const closeModal = React.useCallback((): void => {
    setContent('');
    setDisableResponse(undefined);
    setIsConfirm(false);
    setPendingAction(VendorManagementAction.NONE);
  }, []);
  const [disableResponse, setDisableResponse] = useState<{
    bookingCount: string;
  }>();
  const { data: businessIndustryOptionsData } =
    useGetBusinessIndustryOptionsQuery({});
  useEffect(() => {
    if (businessIndustryOptionsData) {
      dispatch(setBusinessIndustry(businessIndustryOptionsData));
    }
  }, [businessIndustryOptionsData]);
  useEffect(() => {
    return () => {
      dispatch(removeBusinessIndustry());
    };
  }, []);
  const [isConfirm, setIsConfirm] = useState<boolean | undefined>(false);
  const handleSuccessCallBack = useCallback(() => {
    closeModal();
    getFilteredVendors(filterArgs);
  }, [filterArgs]);
  const { data: updateData, isLoading: isLoadingUpdate } = useResponse({
    response: responseForUpdate,
    ShowSuccessToast:
      pendingAction === VendorManagementAction.INACTIVE ? false : true,
    ShowErrorToast: true,
    handleSuccessCallback:
      pendingAction !== VendorManagementAction.INACTIVE
        ? handleSuccessCallBack
        : undefined,
  });
  useEffect(() => {
    if (updateData?.bookingsCount && !isConfirm) {
      setContent(
        ADMIN_MODAL_CONTENT.DISABLE.content_booking.replace(
          ':bookingCount',
          updateData?.bookingsCount,
        ),
      );
      setDisableResponse({ bookingCount: updateData?.bookingsCount });
    } else if (
      responseForUpdate?.isSuccess &&
      pendingAction === VendorManagementAction.INACTIVE &&
      (updateData?.bookingsCount == 0 || isConfirm)
    ) {
      handleSuccessCallBack();
      showToast(responseForUpdate?.data?.message, 'success');
    }
  }, [updateData, responseForUpdate]);
  const { isLoading, data } = useResponse({
    response,
    ShowErrorToast: true,
    isResponseOnly: true,
  });
  useEffect(() => {
    if (data?.data?.data) {
      setPageInfo(data.data.pageInfo);
      setResponsePageIfo(data.data?.pageInfo);
      setVendorData(data.data.data);
      dispatch(setPageLoader(false));
    }
  }, [data]);

  const handleAction = React.useCallback(
    (action: VendorManagementAction, vendor: VendorListingItem): void => {
      setPendingAction(action);
      setVendorItem(vendor);
      handleDetails(action);
    },
    [],
  );
  const handleDetails = (action: string) => {
    switch (action) {
      case VendorManagementAction.NONE:
        break;
      case VendorManagementAction.ACTIVE:
        setTitle(ADMIN_MODAL_CONTENT.ACTIVE.title);
        setContent(ADMIN_MODAL_CONTENT.ACTIVE.content);
        break;
      case VendorManagementAction.INACTIVE:
        setTitle(ADMIN_MODAL_CONTENT.DISABLE.title);
        setContent(ADMIN_MODAL_CONTENT.DISABLE.content);
        break;
      default:
        break;
    }
  };

  const handlePendingAction = React.useCallback((): void => {
    switch (pendingAction) {
      case VendorManagementAction.NONE:
        break;
      case VendorManagementAction.ACTIVE:
        vendorItem?.id &&
          updateVendorStatus({ id: vendorItem?.id, status: true });
        break;
      case VendorManagementAction.INACTIVE:
        if (isConfirm) {
          vendorItem?.id &&
            updateVendorStatus({
              id: vendorItem?.id,
              status: false,
              hasExistingBookingsCheck: true,
            });
          return;
        }
        vendorItem?.id &&
          updateVendorStatus({
            id: vendorItem?.id,
            status: false,
            hasExistingBookingsCheck: false,
          });
        return;
      default:
        break;
    }
    setPendingAction(VendorManagementAction.NONE);
    getFilteredVendors(filterArgs);
  }, [pendingAction, vendorItem, isConfirm]);
  if (pageLoader) {
    return <LoadingSpinner extraClass="listing-spinner" />;
  }

  return (
    <div>
      <ActionStateContext.Provider value={new VendorListActionContext()}>
        <Table
          isLoading={isLoading}
          columns={getVendorTableHeaders(businessIndustryOptions)}
          rows={vendorData}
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
          disabled={isLoadingUpdate}
          YesButtonText={
            isLoadingUpdate ? ButtonTexts.UPDATING : ButtonTexts.YES
          }
          title={title}
          content={content}
          setIsChecked={(e: boolean) => setIsConfirm(e)}
          open={
            pendingAction === VendorManagementAction.ACTIVE ||
            pendingAction === VendorManagementAction.INACTIVE
          }
          checkList={disableResponse?.bookingCount ? ['Confirm Disable'] : []}
          onClose={closeModal}
          onYes={handlePendingAction}
        />
      </ActionStateContext.Provider>
    </div>
  );
};

export default VendorTableListing;

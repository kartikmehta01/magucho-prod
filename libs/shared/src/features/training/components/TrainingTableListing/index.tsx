import { APIS_ENDPOINTS, VENDOR_ENDPOINTS } from 'constants/endpoints';
import {
  AssetFilter,
  FilterPrefix,
  SortOrder,
  TableFilterStoreType,
  TableSortValueType,
} from '@/types';
import {
  ButtonTexts,
  MODAL_LINK_CONTENT,
  TRAINING_ACTIONS,
  UNLIST_WARNING_MESSAGE,
  publishedCheckListForAdmin,
  publishedCheckListForVendor,
  publishedCheckListForVendorOptions,
} from 'constants/static';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { StatusHistory, UpdateStatusBody } from '@/features/experience/types';
import {
  TrainingListingItem,
  TrainingManagementAction,
} from '@/features/training/types';
import { useAppDispatch, useAppSelector } from 'hooks/storeHook';
import {
  useDeleteTrainingMutation,
  useUpdateAssetStatusMutation,
} from '@/service/vendorApiServices/assetActionsManagement';

import { ASSET_STATUS_CHANGE_VALIDATION } from '@/features/experience/constants/validations';
import { ActionStateContext } from '@/components/Table/ActionContext';
import { AdminAssetActions } from '@/features/product/types';
import ConfirmationModal from '@/components/ConfirmationModal';
import { ConvertToFiltersType } from '@/components/Table/TableFilters';
import Link from 'next/link';
import LoadingSpinner from '@/components/LoadingSpinner';
import { OptionsProps } from '@/elements/Select';
import { PageInfo } from '@/types';
import PaginationList from '@/features/pagination/components/PaginationList';
import { ROLES } from '@/features/authentication/types';
import StatusHistoryTable from '@/components/StatusHistoryTable';
import { Table } from '@/components/Table';
import TextArea from '@/elements/TextArea';
import { TrainingListActionsContext } from './TrainingListActionContext';
import { TrainingListActionsContextAdmin } from './TrainingListActionContextAdmin';
import { findTruthy } from 'lib/helper/functional';
import { setPageLoader } from '@/segments/loading.Slice';
import { sortByDate } from '@/features/experience/constants/functional';
import { trainingTableHeaders } from './Column';
import { trainingTableHeadersForAdmin } from './ColumnForAdmin';
import { useForm } from 'react-hook-form';
import { useGetTableTrainingMutation } from '@/service/trainingApi';
import usePagination from '@/features/pagination/hooks/usePagination';
import useResponse from 'hooks/useResponse';
import { yupResolver } from '@hookform/resolvers/yup';

const TrainingTableListing = ({
  categoryOptions,
  role,
  createLink,
}: {
  categoryOptions: OptionsProps[];
  role: ROLES;
  createLink?: string;
}) => {
  const [responsePageIfo, setResponsePageIfo] = useState<PageInfo>();
  const dispatch = useAppDispatch();
  //For holding Trainiing List

  const [trainingData, setTrainingData] = useState<TrainingListingItem[]>([]);
  const [training, setTraining] = React.useState<TrainingListingItem | null>(
    null,
  );
  const [title, setTitle] = useState<string>('');
  const [content, setContent] = useState<string>('');
  const [pendingAction, setPendingAction] = React.useState<
    TrainingManagementAction | AdminAssetActions
  >(TrainingManagementAction.NONE);
  const [getTableTraining, response] = useGetTableTrainingMutation(); //Mutation that we can pass to pagination hook

  const [sortTableFilter, setSortTableFilter] = useState<TableSortValueType>(
    {},
  );
  const [filterValue, setFilterValue] = useState<TableFilterStoreType>({});
  const {
    register,
    formState: { errors },
    setValue,
    reset,
    handleSubmit,
  } = useForm({
    resolver: yupResolver(ASSET_STATUS_CHANGE_VALIDATION),
    shouldFocusError: true,
  });
  useEffect(() => {
    if (pendingAction) {
      pendingAction === TrainingManagementAction.WITHDRAW
        ? setValue('status', TrainingManagementAction.DRAFT)
        : setValue('status', pendingAction);
    }
  }, [pendingAction]);
  const onSortChange = (name: keyof TrainingListingItem, order: SortOrder) => {
    if (order === SortOrder.none) {
      setSortTableFilter({});
      return;
    }
    setSortTableFilter({ [name]: order });
  };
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
    if (data && data?.data?.data) {
      setPageInfo(data?.data.pageInfo);
      setResponsePageIfo(data?.data.pageInfo);
      setTrainingData(data?.data.data);
    }
  }, [data]);
  const onFilterChange = (name: keyof TrainingListingItem, val: string) => {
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
    const defaultFilters = {
      limit: 10,
      page: 1,
      ...(Object.keys(filterValue).length && {
        where: JSON.stringify(filterValue),
      }),
      ...(Object.keys(sortTableFilter).length && {
        sort: JSON.stringify([sortTableFilter]),
      }),
    };
    return defaultFilters;
  }, [
    filterValue,
    sortTableFilter,
    // status,
  ]);

  //using pagination Hook
  const { setPageInfo, setFuncArgs, next, jump, prev } =
    usePagination<AssetFilter>(getTableTraining, filterArgs); // Pagination Hook returns

  //set arguments when filter changes
  useEffect(() => {
    setFuncArgs(filterArgs);
  }, [filterArgs]);

  //Page Loader
  const { pageLoader } = useAppSelector((state) => state.loadingSlice);
  const [updateTrainingStatus, responseForUpdate] =
    useUpdateAssetStatusMutation();
  const [deleteTraining, responseForDelete] = useDeleteTrainingMutation();
  const closeModal = React.useCallback((): void => {
    reset({});
    setPendingAction(TrainingManagementAction.NONE);
    setValue('remarks', '');
  }, [reset]);

  const handleDetails = (action: string) => {
    switch (action) {
      case TrainingManagementAction.NONE:
        break;
      case TrainingManagementAction.DRAFT:
        setTitle(TRAINING_ACTIONS.TRAINING_UPDATE_TITLE);
        setContent(TRAINING_ACTIONS.DRAFT.content);
        break;
      case TrainingManagementAction.PENDING:
        setTitle(TRAINING_ACTIONS.TRAINING_UPDATE_TITLE);
        setContent(TRAINING_ACTIONS.REVIEW_REQUEST.content);
        break;
      case TrainingManagementAction.PUBLISHED:
        setTitle(TRAINING_ACTIONS.TRAINING_UPDATE_TITLE);
        setContent(TRAINING_ACTIONS.PUBLISH.content);
        break;
      case TrainingManagementAction.UNLISTED:
        setTitle(TRAINING_ACTIONS.TRAINING_UPDATE_TITLE);
        setContent(TRAINING_ACTIONS.UNLIST.content);
        break;
      case TrainingManagementAction.DELETE:
        setTitle(TRAINING_ACTIONS.DELETE.title);
        setContent(TRAINING_ACTIONS.DELETE.content);
        break;
      case AdminAssetActions.APPROVED:
        setTitle(TRAINING_ACTIONS.TRAINING_UPDATE_TITLE);
        setContent(TRAINING_ACTIONS.APPROVED.content);
        break;
      case AdminAssetActions.REVIEW_REQUESTED:
        setTitle(TRAINING_ACTIONS.TRAINING_UPDATE_TITLE);
        setContent(TRAINING_ACTIONS.REVIEW_REQUEST.content);
        break;
      case TrainingManagementAction.WITHDRAW:
        setTitle(TRAINING_ACTIONS.TRAINING_UPDATE_TITLE);
        setContent(TRAINING_ACTIONS.WITHDRAW.content);
        break;
      case TrainingManagementAction.VIEW_REMARKS:
        setTitle(TRAINING_ACTIONS.VIEW_REMARKS.title);
        setContent(TRAINING_ACTIONS.VIEW_REMARKS.content);
        break;
      default:
        break;
    }
  };

  const handleSuccessCallback = useCallback(() => {
    setPendingAction(TrainingManagementAction.NONE);
    getTableTraining(filterArgs);
    reset({});
    setValue('remarks', '');
  }, [filterArgs, reset]);
  const { isLoading: isLoadingUpdate } = useResponse({
    response: responseForUpdate,
    ShowErrorToast: true,
    ShowSuccessToast: true,
    handleSuccessCallback: handleSuccessCallback,
  });
  const { isLoading: isLoadingDelete } = useResponse({
    response: responseForDelete,
    ShowErrorToast: true,
    ShowSuccessToast: true,
    handleSuccessCallback: handleSuccessCallback,
  });
  const [statusHistoryItem, setStatusHistoryItem] =
    useState<StatusHistory | null>();
  const getTheFirstElement = useCallback((statusHistory: StatusHistory[]) => {
    if (statusHistory.length) {
      let elements = statusHistory?.slice(); // Create a shallow copy of the array
      let firstElement = elements?.shift(); // Remove the first element from the copied array
      if (firstElement) {
        setValue('remarks', `${firstElement?.remarks ?? ''}`);
        return firstElement;
      }
    }
    return {} as StatusHistory;
  }, []);

  const handleAction = React.useCallback(
    (action: TrainingManagementAction, training: TrainingListingItem): void => {
      if (action === TrainingManagementAction.VIEW_REMARKS) {
        setStatusHistoryItem(
          getTheFirstElement(training?.statusHistory as StatusHistory[]),
        );
      } else {
        setStatusHistoryItem(null);
      }
      setPendingAction(action);
      setTraining(training);
      handleDetails(action);
    },
    [],
  );

  const handlePendingAction = React.useCallback(
    (updateStatusBody?: UpdateStatusBody): void => {
      switch (pendingAction) {
        case TrainingManagementAction.NONE:
          break;
        case TrainingManagementAction.DRAFT:
          updateTrainingStatus({
            id: training?.id,
            url: APIS_ENDPOINTS.vendorApiEndpoints.createTrainignStep1,
            body: updateStatusBody,
          });
          break;
        case TrainingManagementAction.PUBLISHED:
          updateTrainingStatus({
            id: training?.id,
            url: APIS_ENDPOINTS.vendorApiEndpoints.createTrainignStep1,
            body: updateStatusBody,
          });
          break;
        case AdminAssetActions.APPROVED:
          updateTrainingStatus({
            id: training?.id,
            body: updateStatusBody,
            url: APIS_ENDPOINTS.vendorApiEndpoints.createTrainignStep1,
          });
          break;
        case AdminAssetActions.REVIEW_REQUESTED:
          updateTrainingStatus({
            id: training?.id,
            body: updateStatusBody,
            url: APIS_ENDPOINTS.vendorApiEndpoints.createTrainignStep1,
          });
          break;
        case TrainingManagementAction.PENDING:
          updateTrainingStatus({
            id: training?.id,
            url: APIS_ENDPOINTS.vendorApiEndpoints.createTrainignStep1,
            body: updateStatusBody,
          });
          break;
        case TrainingManagementAction.UNLISTED:
          updateTrainingStatus({
            id: training?.id,
            url: APIS_ENDPOINTS.vendorApiEndpoints.createTrainignStep1,
            body: updateStatusBody,
          });
          break;
        case TrainingManagementAction.WITHDRAW:
          updateTrainingStatus({
            id: training?.id,
            url: APIS_ENDPOINTS.vendorApiEndpoints.createTrainignStep1,
            body: updateStatusBody,
          });
          break;
        case TrainingManagementAction.DELETE:
          deleteTraining(training?.id);
          break;
        default:
          break;
      }
    },
    [pendingAction],
  );
  const FilterArray = (statusHistory: StatusHistory[]) => {
    let elements = statusHistory?.slice();
    elements?.shift();
    return sortByDate(elements) ?? [];
  };
  const handleSubmitHandler = handleSubmit((bodyData) => {
    if (bodyData) {
      handlePendingAction(findTruthy(bodyData) as UpdateStatusBody);
    }
  });

  return (
    <div className="position-relative">
      {createLink && (
        <div className="header-with-btn">
          <Link href={createLink} className="absolute-btn me-2 btn btn-primary">
            <span className="icon">+</span>
            Create
          </Link>
        </div>
      )}
      <ActionStateContext.Provider
        value={
          role === ROLES.vendor
            ? new TrainingListActionsContext()
            : new TrainingListActionsContextAdmin()
        }
      >
        {pageLoader ? (
          <LoadingSpinner extraClass="listing-spinner" />
        ) : (
          <Table
            columns={
              role === ROLES.vendor
                ? trainingTableHeaders(categoryOptions)
                : trainingTableHeadersForAdmin(categoryOptions)
            }
            isLoading={isLoading}
            rows={trainingData}
            onAction={handleAction}
            onSortChange={onSortChange}
            onFilterChange={onFilterChange}
            sortFilter={sortTableFilter}
            appliedfilters={ConvertToFiltersType(filterValue)}
          />
        )}

        {responsePageIfo?.totalCount &&
        responsePageIfo.currentPage &&
        responsePageIfo.totalPage > 1 ? (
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
        ) : (
          <></>
        )}
        <ConfirmationModal
          className={`${
            pendingAction === TrainingManagementAction.DELETE
              ? ''
              : 'user-info-modal big-modal'
          }`}
          note={
            pendingAction === TrainingManagementAction.UNLISTED
              ? UNLIST_WARNING_MESSAGE
              : ''
          }
          title={title}
          YesButtonText={
            isLoadingUpdate
              ? ButtonTexts.UPDATING
              : isLoadingDelete
                ? ButtonTexts.DELETING
                : pendingAction === TrainingManagementAction.DELETE
                  ? ButtonTexts.DELETE
                  : ButtonTexts.UPDATE
          }
          ReactElement={
            pendingAction !== TrainingManagementAction.DELETE && (
              <div className="mt-2">
                <TextArea
                  date={statusHistoryItem?.createdAt}
                  register={register}
                  name={'remarks'}
                  label={'Remarks'}
                  type={'text'}
                  row={0}
                  className={
                    pendingAction === AdminAssetActions.VIEW_REMARKS
                      ? 'border border-white'
                      : ''
                  }
                  disabled={pendingAction === AdminAssetActions.VIEW_REMARKS}
                  defaultValue={
                    pendingAction === AdminAssetActions.VIEW_REMARKS && training
                      ? statusHistoryItem?.remarks
                      : ''
                  }
                  errors={errors}
                  placeholder="Enter some remarks"
                  required={
                    pendingAction === AdminAssetActions.REVIEW_REQUESTED
                      ? true
                      : false
                  }
                />
                {training?.statusHistory && (
                  <StatusHistoryTable
                    data={
                      pendingAction === AdminAssetActions.VIEW_REMARKS
                        ? FilterArray(training?.statusHistory)
                        : sortByDate(training?.statusHistory)
                    }
                  />
                )}
              </div>
            )
          }
          disabled={isLoadingUpdate || isLoadingDelete}
          listOfLinks={
            pendingAction === AdminAssetActions.APPROVED && training?.slug
              ? [
                  {
                    label: MODAL_LINK_CONTENT.CHECK_PLATFORM_COMMISSION.title,
                    value:
                      VENDOR_ENDPOINTS.ASSET_MANAGMENT.TRAINING.price_options.replace(
                        ':slug',
                        training.slug,
                      ),
                  },
                ]
              : []
          }
          content={content}
          open={
            pendingAction === TrainingManagementAction.UNLISTED ||
            pendingAction === TrainingManagementAction.DRAFT ||
            pendingAction === TrainingManagementAction.DELETE ||
            pendingAction === TrainingManagementAction.PENDING ||
            pendingAction === TrainingManagementAction.PUBLISHED ||
            pendingAction === TrainingManagementAction.WITHDRAW ||
            pendingAction === AdminAssetActions.APPROVED ||
            pendingAction === AdminAssetActions.VIEW_REMARKS ||
            pendingAction === AdminAssetActions.REVIEW_REQUESTED
          }
          checkList={
            pendingAction === TrainingManagementAction.PUBLISHED
              ? [
                  {
                    label: (
                      <p key="terms">
                        I agree to the{' '}
                        <Link
                          href={VENDOR_ENDPOINTS.ASSET_TERMS_CONDITIONS}
                          target="_blank"
                          title="Terms of Service"
                        >
                          Terms & Conditions
                        </Link>
                      </p>
                    ),
                    value: 'terms',
                  },
                  ...publishedCheckListForVendorOptions,
                ]
              : pendingAction === AdminAssetActions.APPROVED
                ? publishedCheckListForAdmin
                : []
          }
          NoButtonText={
            pendingAction === AdminAssetActions.VIEW_REMARKS
              ? ButtonTexts.CLOSE
              : ButtonTexts.NO
          }
          onClose={closeModal}
          onYes={
            pendingAction !== AdminAssetActions.VIEW_REMARKS
              ? handleSubmitHandler
              : undefined
          }
        />
      </ActionStateContext.Provider>
    </div>
  );
};

export default TrainingTableListing;

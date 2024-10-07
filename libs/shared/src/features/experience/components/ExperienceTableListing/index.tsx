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
  EXPERIENCE_ACTIONS,
  MODAL_LINK_CONTENT,
  UNLIST_WARNING_MESSAGE,
  publishedCheckListForAdmin,
  publishedCheckListForVendorOptions,
} from 'constants/static';
import {
  ExperienceListingItem,
  ExperienceManagementAction,
  StatusHistory,
  UpdateStatusBody,
} from '../../types';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  useDeleteExperienceMutation,
  useUpdateAssetStatusMutation,
} from '@/service/vendorApiServices/assetActionsManagement';

import { ASSET_STATUS_CHANGE_VALIDATION } from '../../constants/validations';
import { ActionStateContext } from '@/components/Table/ActionContext';
import { AdminAssetActions } from '@/features/product/types';
import ConfirmationModal from '@/components/ConfirmationModal';
import { ConvertToFiltersType } from '@/components/Table/TableFilters';
import { ExperienceListActionsContext } from './ExperienceListActionContext';
import { ExperienceListActionsContextAdmin } from './ExperienceListActionContextAdmin';
import { ExperienceTableHeaders } from './Column';
import { ExperienceTableHeadersAdmin } from './ColumnForAdmin';
import Link from 'next/link';
import { OptionsProps } from '@/elements/Select';
import { PageInfo } from '@/types';
import PaginationList from '@/features/pagination/components/PaginationList';
import { ROLES } from '@/features/authentication/types';
import StatusHistoryTable from '../../../../components/StatusHistoryTable';
import { Table } from '@/components/Table';
import TextArea from '@/elements/TextArea';
import { findTruthy } from 'lib/helper/functional';
import { sortByDate } from '../../constants/functional';
import { useForm } from 'react-hook-form';
import { useGetTableExperiencesMutation } from '@/service/experienceApi';
import usePagination from '@/features/pagination/hooks/usePagination';
import useResponse from 'hooks/useResponse';
import { yupResolver } from '@hookform/resolvers/yup';

const ExperienceTableListing = ({
  categoryOptions,
  role,
  createLink,
}: {
  categoryOptions: OptionsProps[];
  role: ROLES;
  createLink?: string;
}) => {
  //   const [sortBy, setSortBy] = useState<(typeof dummyrows)[0]>();
  const [responsePageIfo, setResponsePageIfo] = useState<PageInfo>();
  //For holding Trainiing List

  const [ExperienceData, setExperienceData] = useState<ExperienceListingItem[]>(
    [],
  );

  const [experience, setExperience] =
    React.useState<ExperienceListingItem | null>(null);
  const [pendingAction, setPendingAction] = React.useState<
    ExperienceManagementAction | AdminAssetActions
  >(ExperienceManagementAction.NONE);
  const [title, setTitle] = useState<string>('');
  const [content, setContent] = useState<string>('');
  const [getTableExperiences, response] = useGetTableExperiencesMutation(); //Mutation that we can pass to pagination hook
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
  const [sortTableFilter, setSortTableFilter] = useState<TableSortValueType>(
    {},
  );
  const [filterValue, setFilterValue] = useState<TableFilterStoreType>({});

  const onSortChange = (
    name: keyof ExperienceListingItem,
    order: SortOrder,
  ) => {
    if (order === SortOrder.none) {
      setSortTableFilter({});
      return;
    }
    setSortTableFilter({ [name]: order });
  };
  const onFilterChange = (name: keyof ExperienceListingItem, val: string) => {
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
  }, [filterValue, sortTableFilter]);

  //using pagination Hook
  const { setPageInfo, setFuncArgs, next, jump, prev } =
    usePagination<AssetFilter>(getTableExperiences, filterArgs); // Pagination Hook returns

  //set arguments when filter changes
  useEffect(() => {
    setFuncArgs(filterArgs);
  }, [filterArgs]);
  const [updateExperienceStatus, responseForUpdate] =
    useUpdateAssetStatusMutation();
  const [deleteExperience, responseForDelete] = useDeleteExperienceMutation();

  useEffect(() => {
    if (pendingAction) {
      pendingAction === ExperienceManagementAction.WITHDRAW
        ? setValue('status', ExperienceManagementAction.DRAFT)
        : setValue('status', pendingAction);
    }
  }, [pendingAction]);
  const { data, isLoading } = useResponse({
    response,
    ShowErrorToast: true,
    isResponseOnly: true,
  });
  useEffect(() => {
    if (data && data?.data?.data) {
      setPageInfo(data?.data.pageInfo);
      setResponsePageIfo(data?.data.pageInfo);
      setExperienceData(data?.data.data);
    }
  }, [data]);

  const handleSuccessCallback = useCallback(() => {
    getTableExperiences(filterArgs);
    setPendingAction(ExperienceManagementAction.NONE);
    reset({});
    setValue('remarks', '');
  }, [filterArgs, reset]);
  const { isLoading: isLoadingUpdate } = useResponse({
    response: responseForUpdate,
    ShowErrorToast: true,
    ShowSuccessToast: true,
    handleSuccessCallback: handleSuccessCallback,
  });

  const { isLoading: isDeleteLoading } = useResponse({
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
    return null;
  }, []);
  const handleAction = useCallback(
    (
      action: ExperienceManagementAction,
      experience: ExperienceListingItem,
    ): void => {
      if (action === ExperienceManagementAction.VIEW_REMARKS) {
        setStatusHistoryItem(
          getTheFirstElement(experience?.statusHistory as StatusHistory[]),
        );
      } else {
        setStatusHistoryItem(null);
      }
      setPendingAction(action);
      setExperience(experience);
      handleDetails(action);
    },
    [],
  );
  const closeModal = useCallback((): void => {
    reset({});
    setValue('remarks', '');
    setPendingAction(ExperienceManagementAction.NONE);
  }, [reset]);

  const handleDetails = useCallback(
    (action: string) => {
      switch (action) {
        case ExperienceManagementAction.NONE:
          break;
        case ExperienceManagementAction.DRAFT:
          setTitle(EXPERIENCE_ACTIONS.EXPERIENCE_UPDATE_TITLE);
          setContent(EXPERIENCE_ACTIONS.DRAFT.content);
          break;
        case ExperienceManagementAction.PENDING:
          setTitle(EXPERIENCE_ACTIONS.EXPERIENCE_UPDATE_TITLE);
          setContent(EXPERIENCE_ACTIONS.REVIEW_REQUEST.content);
          break;
        case ExperienceManagementAction.PUBLISHED:
          setTitle(EXPERIENCE_ACTIONS.EXPERIENCE_UPDATE_TITLE);
          setContent(EXPERIENCE_ACTIONS.PUBLISH.content);
          break;
        case ExperienceManagementAction.UNLISTED:
          setTitle(EXPERIENCE_ACTIONS.EXPERIENCE_UPDATE_TITLE);
          setContent(EXPERIENCE_ACTIONS.UNLIST.content);
          break;
        case ExperienceManagementAction.DELETE:
          setTitle(EXPERIENCE_ACTIONS.DELETE.title);
          setContent(EXPERIENCE_ACTIONS.DELETE.content);
          break;
        case AdminAssetActions.APPROVED:
          setTitle(EXPERIENCE_ACTIONS.EXPERIENCE_UPDATE_TITLE);
          setContent(EXPERIENCE_ACTIONS.APPROVED.content);
          break;
        case AdminAssetActions.REVIEW_REQUESTED:
          setTitle(EXPERIENCE_ACTIONS.EXPERIENCE_UPDATE_TITLE);
          setContent(EXPERIENCE_ACTIONS.REQUEST_CHANGE.content);
          break;
        case ExperienceManagementAction.WITHDRAW:
          setTitle(EXPERIENCE_ACTIONS.EXPERIENCE_UPDATE_TITLE);
          setContent(EXPERIENCE_ACTIONS.WITHDRAW.content);
          break;
        case ExperienceManagementAction.VIEW_REMARKS:
          setTitle(EXPERIENCE_ACTIONS.VIEW_REMARKS.title);
          setContent(EXPERIENCE_ACTIONS.VIEW_REMARKS.content);
          break;
        default:
          break;
      }
    },
    [statusHistoryItem],
  );

  const handlePendingAction = useCallback(
    (updateStatusBody: UpdateStatusBody): void => {
      switch (pendingAction) {
        case ExperienceManagementAction.NONE:
          break;
        case ExperienceManagementAction.DRAFT:
          updateExperienceStatus({
            id: experience?.id,
            url: APIS_ENDPOINTS.vendorApiEndpoints.createExperienceStep1,
            body: updateStatusBody,
          });
          break;
        case ExperienceManagementAction.PUBLISHED:
          updateExperienceStatus({
            url: APIS_ENDPOINTS.vendorApiEndpoints.createExperienceStep1,
            id: experience?.id,
            body: updateStatusBody,
          });
          break;
        case ExperienceManagementAction.UNLISTED:
          updateExperienceStatus({
            url: APIS_ENDPOINTS.vendorApiEndpoints.createExperienceStep1,
            id: experience?.id,
            body: updateStatusBody,
          });
          break;
        case ExperienceManagementAction.WITHDRAW:
          updateExperienceStatus({
            url: APIS_ENDPOINTS.vendorApiEndpoints.createExperienceStep1,
            id: experience?.id,
            body: updateStatusBody,
          });
          break;
        case ExperienceManagementAction.PENDING:
          updateExperienceStatus({
            url: APIS_ENDPOINTS.vendorApiEndpoints.createExperienceStep1,
            id: experience?.id,
            body: updateStatusBody,
          });
          break;
        case AdminAssetActions.REVIEW_REQUESTED:
          updateExperienceStatus({
            url: APIS_ENDPOINTS.vendorApiEndpoints.createExperienceStep1,
            id: experience?.id,
            body: updateStatusBody,
          });
          break;
        case AdminAssetActions.APPROVED:
          updateExperienceStatus({
            url: APIS_ENDPOINTS.vendorApiEndpoints.createExperienceStep1,
            id: experience?.id,
            body: updateStatusBody,
          });
          break;
        case ExperienceManagementAction.DELETE:
          deleteExperience(experience?.id);
          break;
        default:
          break;
      }
    },
    [pendingAction, experience],
  );

  const handleSubmitHandler = handleSubmit((bodyData) => {
    if (bodyData) {
      handlePendingAction(findTruthy(bodyData) as UpdateStatusBody);
    }
  });
  const FilterArray = (statusHistory: StatusHistory[]) => {
    let elements = statusHistory?.slice();
    elements?.shift();
    return sortByDate(elements) ?? [];
  };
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
            ? new ExperienceListActionsContext()
            : new ExperienceListActionsContextAdmin()
        }
      >
        <Table
          isLoading={isLoading}
          columns={
            role === ROLES.vendor
              ? ExperienceTableHeaders(categoryOptions)
              : ExperienceTableHeadersAdmin(categoryOptions)
          }
          rows={ExperienceData}
          onAction={handleAction}
          onSortChange={onSortChange}
          onFilterChange={onFilterChange}
          sortFilter={sortTableFilter}
          appliedfilters={ConvertToFiltersType(filterValue)}
        />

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
            pendingAction === ExperienceManagementAction.DELETE
              ? ''
              : 'user-info-modal big-modal'
          }`}
          note={
            pendingAction === ExperienceManagementAction.UNLISTED
              ? UNLIST_WARNING_MESSAGE
              : ''
          }
          disabled={isLoadingUpdate || isDeleteLoading}
          title={title}
          YesButtonText={
            isLoadingUpdate
              ? ButtonTexts.UPDATING
              : isDeleteLoading
                ? ButtonTexts.DELETING
                : pendingAction === ExperienceManagementAction.DELETE
                  ? ButtonTexts.DELETE
                  : pendingAction === ExperienceManagementAction.PENDING
                    ? ButtonTexts.CONFIRM
                    : ButtonTexts.UPDATE
          }
          listOfLinks={
            pendingAction === AdminAssetActions.APPROVED && experience?.slug
              ? [
                  {
                    label: MODAL_LINK_CONTENT.CHECK_PLATFORM_COMMISSION.title,
                    value:
                      VENDOR_ENDPOINTS.ASSET_MANAGMENT.EXPERIENCE.price_options.replace(
                        ':slug',
                        experience.slug,
                      ),
                  },
                ]
              : []
          }
          content={content}
          open={
            pendingAction === ExperienceManagementAction.UNLISTED ||
            pendingAction === ExperienceManagementAction.DRAFT ||
            pendingAction === ExperienceManagementAction.DELETE ||
            pendingAction === ExperienceManagementAction.PUBLISHED ||
            pendingAction === ExperienceManagementAction.PENDING ||
            pendingAction === AdminAssetActions.APPROVED ||
            pendingAction === ExperienceManagementAction.WITHDRAW ||
            pendingAction === ExperienceManagementAction.VIEW_REMARKS ||
            pendingAction === AdminAssetActions.REVIEW_REQUESTED
          }
          checkList={
            pendingAction === ExperienceManagementAction.PUBLISHED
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
          ReactElement={
            pendingAction !== ExperienceManagementAction.DELETE && (
              <div className="mt-2">
                <TextArea
                  className={
                    pendingAction === AdminAssetActions.VIEW_REMARKS
                      ? 'border border-white'
                      : ''
                  }
                  date={
                    pendingAction === AdminAssetActions.VIEW_REMARKS
                      ? statusHistoryItem?.createdAt
                      : ''
                  }
                  register={register}
                  name={'remarks'}
                  label={'Remarks'}
                  type={'text'}
                  row={0}
                  disabled={pendingAction === AdminAssetActions.VIEW_REMARKS}
                  defaultValue={
                    pendingAction === AdminAssetActions.VIEW_REMARKS &&
                    experience
                      ? statusHistoryItem?.remarks
                      : ''
                  }
                  errors={errors}
                  placeholder="Enter some remarks"
                  required={
                    pendingAction ===
                    ExperienceManagementAction.REVIEW_REQUESTED
                      ? true
                      : false
                  }
                />
                {experience?.statusHistory && (
                  <StatusHistoryTable
                    data={
                      pendingAction === AdminAssetActions.VIEW_REMARKS
                        ? FilterArray(experience?.statusHistory)
                        : sortByDate(experience?.statusHistory)
                    }
                  />
                )}
              </div>
            )
          }
          onClose={closeModal}
          NoButtonText={
            pendingAction === AdminAssetActions.VIEW_REMARKS
              ? ButtonTexts.CLOSE
              : ButtonTexts.NO
          }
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

export default ExperienceTableListing;

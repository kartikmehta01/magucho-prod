'use client';
import { Table } from '@/components/Table';
import { ConciergeTableHeaders } from './Column';
import { ConciergeListActionContext } from '../ConciergeContextProvider';
import { ActionStateContext } from '@/components/Table/ActionContext';
import PaginationList from '@/features/pagination/components/PaginationList';
import {
  FilterPrefix,
  PaginationWithoutArgs,
  SortOrder,
  TableFilterStoreType,
  TableSortValueType,
} from '@/types';
import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ConciergeItem,
  ConciergeManagementAction,
  ConciergeRequestStatus,
} from '@/features/admin/types';
import { UPDATE_CONCIERGE_STATUS } from '@/features/admin/constant/concierge.validation';
import { conciergeStatusUpdateMapping } from '@/features/admin/constant/static';
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';
import usePagination from '@/features/pagination/hooks/usePagination';
import { ConvertToFiltersType } from '@/components/Table/TableFilters';
import {
  useGetConciergeListMutation,
  useUpdateConciergesStatusMutation,
} from '@/service/adminApiServices/conciergeManagement';
import ConfirmationModal from '@/components/ConfirmationModal';
import { ADMIN_MODAL_CONTENT, ButtonTexts } from 'constants/static';
import ConciergeDetails from './ConciergeDetails';
import useResponse from 'hooks/useResponse';
import ConciergeStatusForm from './TableForm';
import { OptionsProps } from '@/elements/Select';

const ConciergeTable = () => {
  const [pendingAction, setPendingAction] = useState<ConciergeManagementAction>(
    ConciergeManagementAction.NONE,
  );
  const [getConciergeList, response] = useGetConciergeListMutation();
  const [title, setTitle] = useState<string>('');
  const [content, setContent] = useState<string>('');
  const [sortTableFilter, setSortTableFilter] = useState<TableSortValueType>(
    {},
  );
  const [conciergeData, setConciergeData] = useState<ConciergeItem[]>([]);
  const [conciergeItem, setConciergeItem] = useState<ConciergeItem | null>(
    null,
  );
  const [filterValue, setFilterValue] = useState<TableFilterStoreType>({});

  const onSortChange = (name: keyof ConciergeItem, order: SortOrder) => {
    if (order === SortOrder.none) {
      setSortTableFilter({});
      return;
    }
    setSortTableFilter({ [name]: order });
  };

  const onFilterChange = (name: keyof ConciergeItem, val: string) => {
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
  const {
    register,
    reset,
    setValue,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(UPDATE_CONCIERGE_STATUS),
    shouldFocusError: true,
  });
  const [updateStatus, responseUpdate] = useUpdateConciergesStatusMutation();
  const onSubmitHandler = handleSubmit((bodyData) => {
    if (
      bodyData.status &&
      bodyData.remarks &&
      conciergeItem &&
      conciergeItem.id
    ) {
      updateStatus({
        id: conciergeItem?.id,
        status: bodyData.status,
        remarks: bodyData.remarks,
        notifyUser: bodyData.notifyUser ? true : false,
      });
    }
  });
  const filterArgs = useMemo(() => {
    const sortFilterVal: TableSortValueType = { ...sortTableFilter };
    const filterTableVal: TableFilterStoreType = { ...filterValue };
    if (
      sortTableFilter &&
      sortTableFilter['fullName'] &&
      typeof sortTableFilter['fullName'] === 'string'
    ) {
      const firstName = sortTableFilter['fullName'];
      sortFilterVal['firstName'] = firstName;
      delete sortFilterVal['fullName'];
    }
    if (
      filterValue &&
      filterValue['fullName'] &&
      typeof filterValue['fullName'] === 'string'
    ) {
      const firstName = filterValue['fullName'].split(' ')[0];
      filterTableVal['firstName'] = firstName;
      if (filterValue['fullName'].split(' ').length > 1) {
        const lastName = filterValue['fullName'].split(' ')[1];
        filterTableVal['lastName'] = lastName;
      }
      delete filterTableVal['fullName'];
    }
    return {
      limit: 10,
      page: 1,
      ...(Object.keys(filterTableVal).length && {
        where: JSON.stringify(filterTableVal),
      }),
      ...(Object.keys(sortFilterVal).length && {
        sort: JSON.stringify([sortFilterVal]),
      }),
    };
  }, [filterValue, sortTableFilter]);
  const handleSuccessCallback = useCallback(() => {
    getConciergeList(filterArgs);
    closeModal();
  }, [filterArgs]);
  const { isLoading: isUpdateLoading } = useResponse({
    response: responseUpdate,
    ShowSuccessToast: true,
    ShowErrorToast: true,
    handleSuccessCallback: handleSuccessCallback,
  });
  //using pagination Hook
  const { pageInfo, setPageInfo, setFuncArgs, next, jump, prev } =
    usePagination<PaginationWithoutArgs>(getConciergeList, filterArgs); // Pagination Hook returns
  const { isLoading, data } = useResponse({ response, isResponseOnly: true });
  useEffect(() => {
    if (data?.data) {
      setPageInfo(data?.data?.pageInfo);
      setConciergeData(data?.data?.data);
    }
  }, [data]);

  //set arguments when filter changes
  useEffect(() => {
    setFuncArgs(filterArgs);
  }, [filterArgs]);
  const closeModal = useCallback((): void => {
    setPendingAction(ConciergeManagementAction.NONE);
    reset({});
    setValue('notifyUser', false);
    setValue('status', '');
    setValue('remarks', '');
  }, []);
  const handleAction = useCallback(
    (action: ConciergeManagementAction, concierge: ConciergeItem): void => {
      setPendingAction(action);
      setConciergeItem(concierge);
      handleDetails(action);
    },
    [],
  );
  const handleDetails = (action: string) => {
    switch (action) {
      case ConciergeManagementAction.NONE:
        break;
      case ConciergeManagementAction.VIEW:
        setTitle(ADMIN_MODAL_CONTENT.CONCIERGE.UPDATE.title);
        setContent(ADMIN_MODAL_CONTENT.CONCIERGE.UPDATE.content);
        break;
      case ConciergeManagementAction.UPDATE:
        setTitle(ADMIN_MODAL_CONTENT.CONCIERGE.title);
        setContent('');
        break;
      default:
        break;
    }
  };

  return (
    <>
      <div className="header-container">
        <h1 className="page-header">Concierge</h1>
      </div>
      <div className="tab-content">
        <ActionStateContext.Provider value={new ConciergeListActionContext()}>
          <Table
            columns={ConciergeTableHeaders}
            onAction={handleAction}
            onSortChange={onSortChange}
            onFilterChange={onFilterChange}
            sortFilter={sortTableFilter}
            appliedfilters={ConvertToFiltersType(filterValue)}
            rows={conciergeData}
            isLoading={isLoading}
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
          ) : (
            ''
          )}
          <ConfirmationModal
            disabled={isUpdateLoading}
            className={
              pendingAction === ConciergeManagementAction.VIEW
                ? 'user-info-modal big-modal'
                : ''
            }
            title={title}
            content={content}
            open={
              pendingAction === ConciergeManagementAction.VIEW ||
              pendingAction === ConciergeManagementAction.UPDATE
            }
            NoButtonText={'Cancel'}
            onClose={closeModal}
            YesButtonText={
              isUpdateLoading ? ButtonTexts.UPDATING : ButtonTexts.UPDATE
            }
            onYes={
              pendingAction === ConciergeManagementAction.VIEW
                ? undefined
                : onSubmitHandler
            }
            ReactElement={
              pendingAction === ConciergeManagementAction.UPDATE ? (
                <ConciergeStatusForm
                  register={register}
                  errors={errors}
                  onSubmitHandler={onSubmitHandler}
                  Conciergeoptions={
                    conciergeItem?.status
                      ? [
                          { label: 'Select a Status', value: '' },
                          ...conciergeStatusUpdateMapping[
                            conciergeItem?.status
                          ],
                        ]
                      : ([] as OptionsProps[])
                  }
                />
              ) : conciergeItem ? (
                <ConciergeDetails id={conciergeItem.id as string}>
                  {conciergeItem.status !== ConciergeRequestStatus.CLOSED ? (
                    <ConciergeStatusForm
                      title="Update Status"
                      register={register}
                      errors={errors}
                      onSubmitHandler={onSubmitHandler}
                      Conciergeoptions={[
                        { label: 'Select a Status', value: '' },
                        ...conciergeStatusUpdateMapping[conciergeItem?.status],
                      ]}
                      button="Update"
                    />
                  ) : null}
                </ConciergeDetails>
              ) : null
            }
          />
        </ActionStateContext.Provider>
      </div>
    </>
  );
};

export default ConciergeTable;

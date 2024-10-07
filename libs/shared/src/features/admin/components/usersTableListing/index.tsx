'use client';

import { FilterPrefix, PaginationWithoutArgs } from '@/types';
import { SortOrder, TableFilterStoreType, TableSortValueType } from '@/types';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { UserListingItem, UserManagementAction } from '../../types';
import { useAppDispatch } from 'hooks/storeHook';
import {
  useGetUsersMutation,
  useUpdateUsersStatusMutation,
} from '@/service/adminApiServices/usersManagement';

import { ADMIN_MODAL_CONTENT, ButtonTexts } from 'constants/static';
import { ActionStateContext } from '@/components/Table/ActionContext';
import ConfirmationModal from '@/components/ConfirmationModal';
import { ConvertToFiltersType } from '@/components/Table/TableFilters';
import PaginationList from '@/features/pagination/components/PaginationList';
import { Table } from '@/components/Table';
import { UserListActionContext } from './UserListActionContext';
import { UserListingTableHeaders } from './Column';
import { setPageLoader } from '@/segments/loading.Slice';
import usePagination from '@/features/pagination/hooks/usePagination';
import useResponse from 'hooks/useResponse';

const UserTableListing = () => {
  const [userData, setUserData] = useState<UserListingItem[]>([]);
  const [userItem, setUserItem] = React.useState<UserListingItem | null>(null);
  const dispatch = useAppDispatch(); // Using for loader
  const [pendingAction, setPendingAction] =
    React.useState<UserManagementAction>(UserManagementAction.NONE);
  const [title, setTitle] = useState<string>('');
  const [content, setContent] = useState<string>('');
  const [getUsers, response] = useGetUsersMutation();
  const [updateUser, responseForUpdate] = useUpdateUsersStatusMutation();
  const [sortTableFilter, setSortTableFilter] = useState<TableSortValueType>(
    {},
  );
  const [filterValue, setFilterValue] = useState<TableFilterStoreType>({});

  const onSortChange = (name: keyof UserListingItem, order: SortOrder) => {
    if (order === SortOrder.none) {
      setSortTableFilter({});
      return;
    }
    setSortTableFilter({ [name]: order });
  };

  const onFilterChange = (name: keyof UserListingItem, val: string) => {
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
    const sortFilterVal: TableSortValueType = { ...sortTableFilter };
    const filterTableVal: TableFilterStoreType = { ...filterValue };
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

  //using pagination Hook
  const { pageInfo, setPageInfo, setFuncArgs, next, jump, prev } =
    usePagination<PaginationWithoutArgs>(getUsers, filterArgs); // Pagination Hook returns

  //set arguments when filter changes
  useEffect(() => {
    setFuncArgs(filterArgs);
  }, [filterArgs]);

  //Page Loader
  const { isLoading, data } = useResponse({ response, isResponseOnly: true });
  useEffect(() => {
    if (data?.data) {
      setPageInfo(data.data.pageInfo);
      setUserData(data.data.data);
      dispatch(setPageLoader(false));
    }
  }, [data]);
  const handleSuccessCallBack = useCallback(() => {
    setPendingAction(UserManagementAction.NONE);
    getUsers(filterArgs);
  }, [filterArgs]);
  const { isLoading: isLoadingEdit } = useResponse({
    response: responseForUpdate,
    ShowErrorToast: true,
    ShowSuccessToast: true,
    handleSuccessCallback: handleSuccessCallBack,
  });

  const handleAction = useCallback(
    (action: UserManagementAction, user: UserListingItem): void => {
      setPendingAction(action);
      setUserItem(user);
      handleDetails(action);
    },
    [],
  );
  const closeModal = useCallback(
    (): void => setPendingAction(UserManagementAction.NONE),
    [],
  );

  const handleDetails = (action: string) => {
    switch (action) {
      case UserManagementAction.NONE:
        break;
      case UserManagementAction.ENABLE:
        setTitle(ADMIN_MODAL_CONTENT.USERS.ENABLE.title);
        setContent(ADMIN_MODAL_CONTENT.USERS.ENABLE.content);
        break;
      case UserManagementAction.DISABLE:
        setTitle(ADMIN_MODAL_CONTENT.USERS.DISABLE.title);
        setContent(ADMIN_MODAL_CONTENT.USERS.DISABLE.content);
        break;
      default:
        break;
    }
  };

  const handlePendingAction = useCallback((): void => {
    switch (pendingAction) {
      case UserManagementAction.NONE:
        break;
      case UserManagementAction.ENABLE:
        updateUser({ id: userItem?.id, status: true });
        break;
      case UserManagementAction.DISABLE:
        updateUser({ id: userItem?.id, status: false });
        break;
      default:
        break;
    }
  }, [pendingAction, userItem]);

  return (
    <div>
      <ActionStateContext.Provider value={new UserListActionContext()}>
        <Table
          isLoading={isLoading}
          columns={UserListingTableHeaders}
          rows={userData}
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
        ) : (
          ''
        )}

        <ConfirmationModal
          disabled={isLoadingEdit}
          YesButtonText={isLoadingEdit ? ButtonTexts.UPDATING : ButtonTexts.YES}
          title={title}
          content={content}
          open={
            pendingAction === UserManagementAction.ENABLE ||
            pendingAction === UserManagementAction.DISABLE
          }
          onClose={closeModal}
          onYes={handlePendingAction}
        />
      </ActionStateContext.Provider>
    </div>
  );
};

export default UserTableListing;

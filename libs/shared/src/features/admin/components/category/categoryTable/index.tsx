'use client';

import { ButtonTexts, CATEGORY_ACTION_CONTENT } from 'constants/static';
import {
  CategoryItemWithId,
  FilterPrefix,
  SortOrder,
  TableFilterStoreType,
  TableSortValueType,
} from '@/types';
import { useCallback, useEffect, useState } from 'react';
import {
  useDeleteCategoryMutation,
  useGetCategoriesWithIdMutation,
} from '@/service/categoryApi';

import { Button } from '@/React-Bootstrap';
import { CategoryManagementAction } from '../../../types';
import CategoryModal from '../../modal/CategoryModal';
import { CategoryTableHeaders } from './Column';
import ConfirmationModal from '@/components/ConfirmationModal';
import { ConvertToFiltersType } from '@/components/Table/TableFilters';
import PaginationList from '@/features/pagination/components/PaginationList';
import { PaginationWithoutArgs } from '@/types';
import { Table } from '@/components/Table';
import { useMemo } from 'react';
import usePagination from '@/features/pagination/hooks/usePagination';
import useResponse from 'hooks/useResponse';

export default function CategoryTable() {
  const [listOfElements, setListOfElements] = useState<CategoryItemWithId[]>(
    [],
  );

  const [request, setRequest] = useState<CategoryItemWithId | null>(null);
  const [pendingAction, setPendingAction] = useState<CategoryManagementAction>(
    CategoryManagementAction.NONE,
  );
  const [getCategoriesWithId, response] = useGetCategoriesWithIdMutation();
  const [cellClickedId, setSellClickId] = useState<string>();
  const [saveClicked, setSaveClicked] = useState<string>();
  const [title, setTitle] = useState<string>('');
  const [content, setContent] = useState<string>('');
  const [deleteCategory, responseOfDel] = useDeleteCategoryMutation();
  const [sortTableFilter, setSortTableFilter] = useState<TableSortValueType>(
    {},
  );
  const [filterValue, setFilterValue] = useState<TableFilterStoreType>({});

  const onSortChange = useCallback(
    (name: keyof CategoryItemWithId, order: SortOrder) => {
      if (order === SortOrder.none) {
        setSortTableFilter({});
        return;
      }
      setSortTableFilter({ [name]: order });
    },
    [],
  );

  const onFilterChange = useCallback(
    (name: keyof CategoryItemWithId, val: string) => {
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
    },
    [],
  );
  const handleSuccessCallback = useCallback(() => {
    setSellClickId(request?.id);
    setPendingAction(CategoryManagementAction.NONE);
    setRequest(null);
  }, [request]);

  const { isLoading: isDeleteLoading } = useResponse({
    response: responseOfDel,
    ShowErrorToast: true,
    ShowSuccessToast: true,
    handleSuccessCallback: handleSuccessCallback,
  });

  const filterArgs = useMemo(() => {
    setSaveClicked(undefined);
    return {
      wantDataOnly: false,
      limit: 10,
      page: 1,
      ...(Object.keys(filterValue).length && {
        where: JSON.stringify(filterValue),
      }),
      ...(Object.keys(sortTableFilter).length && {
        sort: JSON.stringify([sortTableFilter]),
      }),
    };
  }, [saveClicked, filterValue, sortTableFilter, cellClickedId]);

  const { pageInfo, setPageInfo, setFuncArgs, jump, prev, next } =
    usePagination<PaginationWithoutArgs>(getCategoriesWithId, filterArgs);

  useEffect(() => {
    setFuncArgs(filterArgs);
  }, [filterArgs, saveClicked]);

  const { isLoading, data } = useResponse({
    response,
    ShowErrorToast: true,
    isResponseOnly: true,
  });

  const handleClose = useCallback(() => {
    setPendingAction(CategoryManagementAction.NONE);
    setRequest(null);
  }, []);
  useEffect(() => {
    if (data) {
      setPageInfo(data?.data?.pageInfo);
      setListOfElements(data?.data?.data);
    }
  }, [data]);

  const handleAction = useCallback(
    (action: CategoryManagementAction, request: CategoryItemWithId): void => {
      setPendingAction(action);
      setRequest(request);
      handleDetails(action);
    },
    [],
  );

  const handleDetails = useCallback((action: string) => {
    switch (action) {
      case CategoryManagementAction.NONE:
        break;
      case CategoryManagementAction.EDIT:
        setTitle(CATEGORY_ACTION_CONTENT.EDIT.title);
        setContent(CATEGORY_ACTION_CONTENT.EDIT.content);
        break;
      case CategoryManagementAction.DELETE:
        setTitle(CATEGORY_ACTION_CONTENT.DELETE.title);
        setContent(CATEGORY_ACTION_CONTENT.DELETE.content);
        break;
      default:
        break;
    }
  }, []);

  const closeModal = useCallback(
    (): void => setPendingAction(CategoryManagementAction.NONE),
    [],
  );

  const handlePendingAction = useCallback((): void => {
    switch (pendingAction) {
      case CategoryManagementAction.NONE:
        break;
      case CategoryManagementAction.DELETE:
        deleteCategory({ id: request?.id });
        break;
      default:
        break;
    }
  }, [pendingAction, request]);
  const handleShow = useCallback(() => {
    setRequest(null);
    setPendingAction(CategoryManagementAction.ADD);
  }, []);
  return (
    <>
      <div className="header-container header-with-btn mb-4">
        <h1 className="page-header">Categories</h1>
        <Button className="btn btn-primary me-0" onClick={handleShow}>
          <span className="icon">+</span>
          Create
        </Button>
      </div>

      <>
        <Table
          isLoading={isLoading}
          columns={CategoryTableHeaders}
          rows={listOfElements}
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
      </>

      <ConfirmationModal
        YesButtonText={
          isDeleteLoading ? ButtonTexts.DELETING : ButtonTexts.DELETE
        }
        title={title}
        disabled={isDeleteLoading}
        content={content}
        open={pendingAction === CategoryManagementAction.DELETE}
        onClose={closeModal}
        onYes={handlePendingAction}
      />
      <CategoryModal
        asset={pendingAction === CategoryManagementAction.EDIT ? request : null}
        setShow={handleClose}
        show={
          pendingAction === CategoryManagementAction.EDIT ||
          pendingAction === CategoryManagementAction.ADD
        }
        setSaveClicked={setSaveClicked}
      />
    </>
  );
}

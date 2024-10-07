'use client';

import {
  FilterPrefix,
  PaginationWithoutArgs,
  SortOrder,
  TableFilterStoreType,
  TableSortValueType,
} from '@/types';
import {
  useDeleteFaqOfCategoryMutation,
  useGetAllFaqMutation,
} from '@/service/faqApi';
import { useCallback, useEffect, useMemo, useState } from 'react';

import { Button } from '@/React-Bootstrap';
import ConfirmationModal from '@/components/ConfirmationModal';
import { ConvertToFiltersType } from '@/components/Table/TableFilters';
import { ButtonTexts, FAQ_ACTION_CONTENT } from 'constants/static';
import FaqEntryModal from '../../modal/FaqModal';
import { FaqManagementAction } from '../../../types';
import { FaqTableHeaders } from './Column';
import { FaqType } from '../../../types';
import { OptionsProps } from '@/elements/Select';
import PaginationList from '@/features/pagination/components/PaginationList';
import React from 'react';
import { Table } from '@/components/Table';
import usePagination from '@/features/pagination/hooks/usePagination';
import useResponse from 'hooks/useResponse';

interface IFaqTableProps {
  categoryOptions: OptionsProps[];
  setCategoryOptions: React.Dispatch<React.SetStateAction<OptionsProps[]>>;
}
export default function FaqTable({
  categoryOptions,
  setCategoryOptions,
}: IFaqTableProps) {
  const [listOfElements, setListOfElements] = useState<FaqType[]>([]);
  const [saveClicked, setSaveClicked] = useState<boolean>(false);
  const [showCreate, setShowCreate] = useState(false);
  const [getAllFaq, response] = useGetAllFaqMutation();
  const [request, setRequest] = React.useState<FaqType | null>(null);

  const [pendingAction, setPendingAction] = React.useState<FaqManagementAction>(
    FaqManagementAction.NONE,
  );

  const [title, setTitle] = useState<string>('');
  const [content, setContent] = useState<string>('');
  const [showEdit, setShowEdit] = useState(false);
  const [deleteFaqOfCategory, responseOfDel] = useDeleteFaqOfCategoryMutation();

  const [sortTableFilter, setSortTableFilter] = useState<TableSortValueType>(
    {},
  );
  const [filterValue, setFilterValue] = useState<TableFilterStoreType>({});

  const onSortChange = (name: keyof FaqType, order: SortOrder) => {
    if (order === SortOrder.none) {
      setSortTableFilter({});
      return;
    }
    setSortTableFilter({ [name]: order });
  };

  const onFilterChange = (name: keyof FaqType, val: string) => {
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

  const filterArgs = useMemo(() => {
    setSaveClicked(false);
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
  }, [saveClicked, filterValue, sortTableFilter]);

  const { pageInfo, setPageInfo, setFuncArgs, jump, prev, next } =
    usePagination<PaginationWithoutArgs>(getAllFaq, filterArgs);

  useEffect(() => {
    setFuncArgs(filterArgs);
  }, [filterArgs, saveClicked]);

  useEffect(() => {
    getAllFaq({ wantDataOnly: false });
  }, []);
  const { isLoading, data } = useResponse({
    response,
    ShowErrorToast: true,
    isResponseOnly: true,
  });
  useEffect(() => {
    if (data) {
      setListOfElements(data?.data?.data);
      setPageInfo(data?.data?.pageInfo);
    }
  }, [data]);
  const handleSuccessDeleteCallback = useCallback(() => {
    setSaveClicked(true);
    setPendingAction(FaqManagementAction.NONE);
  }, []);
  const { isLoading: isLoadingDelete } = useResponse({
    response: responseOfDel,
    ShowErrorToast: true,
    ShowSuccessToast: true,
    handleSuccessCallback: handleSuccessDeleteCallback,
  });

  const handleAction = useCallback(
    (action: FaqManagementAction, request: FaqType): void => {
      setPendingAction(action);
      setRequest(request);
      handleDetails(action);
    },
    [],
  );

  const handleDetails = (action: string) => {
    switch (action) {
      case FaqManagementAction.EDIT:
        setShowEdit(true);
        setTitle(FAQ_ACTION_CONTENT.EDIT.title);
        setContent(FAQ_ACTION_CONTENT.EDIT.content);
        break;
      case FaqManagementAction.DELETE:
        setTitle(FAQ_ACTION_CONTENT.DELETE.title);
        setContent(FAQ_ACTION_CONTENT.DELETE.content);
        break;
      default:
        break;
    }
  };

  const closeModal = useCallback(
    (): void => setPendingAction(FaqManagementAction.NONE),
    [],
  );
  const handlePendingAction = useCallback((): void => {
    if (pendingAction === FaqManagementAction.DELETE) {
      deleteFaqOfCategory({ id: request?.id });
    }
  }, [pendingAction, request]);

  return (
    <div className="position-relative">
      <div className="header-with-btn">
        <Button
          variant="primary"
          type="button"
          className="absolute-btn me-2"
          onClick={() => setShowCreate(true)}
        >
          <span className="icon">+</span>
          Create
        </Button>
      </div>
      <FaqEntryModal
        setShow={setShowCreate}
        show={showCreate}
        setSaveClicked={setSaveClicked}
        setCategoryOptions={setCategoryOptions}
      />

      {categoryOptions && (
        <Table
          isLoading={isLoading}
          columns={FaqTableHeaders(categoryOptions)}
          rows={listOfElements}
          onAction={handleAction}
          onSortChange={onSortChange}
          onFilterChange={onFilterChange}
          sortFilter={sortTableFilter}
          appliedfilters={ConvertToFiltersType(filterValue)}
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
      ) : (
        ''
      )}
      <ConfirmationModal
        title={title}
        YesButtonText={
          isLoadingDelete ? ButtonTexts.DELETING : ButtonTexts.DELETE
        }
        disabled={isLoadingDelete}
        content={content}
        open={pendingAction === FaqManagementAction.DELETE}
        onClose={closeModal}
        onYes={handlePendingAction}
      />
      {pendingAction === FaqManagementAction.EDIT && request ? (
        <FaqEntryModal
          asset={request}
          setShow={setShowEdit}
          show={showEdit}
          setSaveClicked={setSaveClicked}
          setCategoryOptions={setCategoryOptions}
        />
      ) : (
        ''
      )}
    </div>
  );
}

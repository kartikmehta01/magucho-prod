'use client';

import { CatOfFaqManagementAction, FaqCategory } from '../../../types';
import {
  FilterPrefix,
  SortOrder,
  TableFilterStoreType,
  TableSortValueType,
} from '@/types';
import { useAppDispatch, useAppSelector } from '@/hooks';
import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  useDeleteCategoryOfFaqMutation,
  useGetAllCategoriesOfFaqMutation,
} from '@/service/faqApi';

import { Button } from '@/React-Bootstrap';
import { CatOfFaqTableHeaders } from './column';
import ConfirmationModal from '@/components/ConfirmationModal';
import { ConvertToFiltersType } from '@/components/Table/TableFilters';
import { FAQ_ACTION_CONTENT } from 'constants/static';
import FaqCategoryModal from '../../modal/FaqCategoryModal';
import LoadingSpinner from '@/components/LoadingSpinner';
import { OptionsProps } from '@/elements/Select';
import { Table } from '@/components/Table';
import { setPageLoader } from '@/segments/loading.Slice';
import { showToast } from '@/toast';

export default function FaqCategoriesTable({
  setCategoryOptions,
}: {
  setCategoryOptions: React.Dispatch<React.SetStateAction<OptionsProps[]>>;
}) {
  const [listOfElements, setListOfElements] = useState<FaqCategory[]>([]);
  const dispatch = useAppDispatch();
  const [showCreate, setShowCreate] = useState(false);
  const { pageLoader } = useAppSelector((state) => state.loadingSlice);
  const [getAllCategoriesOfFaq, response] = useGetAllCategoriesOfFaqMutation();
  const [saveClicked, setSaveClicked] = useState<boolean>(false);
  const [request, setRequest] = useState<FaqCategory | null>(null);
  const [pendingAction, setPendingAction] = useState<CatOfFaqManagementAction>(
    CatOfFaqManagementAction.NONE,
  );
  const [deleteCategoryOfFaq, responseOfDel] = useDeleteCategoryOfFaqMutation();

  const [title, setTitle] = useState<string>('');
  const [content, setContent] = useState<string>('');
  const [showEdit, setShowEdit] = useState(false);
  const [sortTableFilter, setSortTableFilter] = useState<TableSortValueType>(
    {},
  );
  const [funcArgs, setFuncArgs] = useState<{ where?: string; sort?: string }>(
    {},
  );
  const [filterValue, setFilterValue] = useState<TableFilterStoreType>({});
  const onSortChange = (name: keyof FaqCategory, order: SortOrder) => {
    if (order === SortOrder.none) {
      setSortTableFilter({});
      return;
    }
    setSortTableFilter({ [name]: order });
  };

  const onFilterChange = (name: keyof FaqCategory, val: string) => {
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
    return {
      ...(Object.keys(filterValue).length && {
        where: JSON.stringify(filterValue),
      }),
      ...(Object.keys(sortTableFilter).length && {
        sort: JSON.stringify([sortTableFilter]),
      }),
    };
  }, [saveClicked, filterValue, sortTableFilter]);

  useEffect(() => {
    setFuncArgs(filterArgs);
  }, [filterArgs, saveClicked, sortTableFilter]);

  useEffect(() => {
    if (saveClicked) {
      getAllCategoriesOfFaq(funcArgs);
      setSaveClicked(false);
    }
  }, [saveClicked, funcArgs]);

  useEffect(() => {
    getAllCategoriesOfFaq(filterArgs);
  }, [filterArgs]);

  useEffect(() => {
    if (response.isLoading) {
      dispatch(setPageLoader(true));
    } else if (response.isError) {
      if ('data' in response.error) {
        showToast(response.error.data.message, 'error');
        return;
      }
    }
    if (response.isSuccess) {
      if ('data' in response.data && response.data.data) {
        setListOfElements(response.data.data);
        const optionWithName = response.data.data.map((item: any) => {
          return { value: item.name, label: item.name };
        });
        setCategoryOptions &&
          setCategoryOptions([
            { value: '', label: 'Select Category' },
            ...optionWithName,
          ]);
      }
      dispatch(setPageLoader(false));
    }
  }, [response]);

  useEffect(() => {
    if (responseOfDel.isError) {
      if ('data' in responseOfDel.error) {
        showToast(responseOfDel.error.data.message, 'error');
        return;
      }
    }
    if (responseOfDel.isSuccess) {
      if (
        typeof responseOfDel.data === 'object' &&
        'message' in responseOfDel.data
      ) {
        if (typeof responseOfDel.data.message === 'string') {
          showToast(responseOfDel.data.message, 'success');
        }
      }
      setSaveClicked(true);
    }
  }, [responseOfDel]);

  const handleAction = useCallback(
    (action: CatOfFaqManagementAction, request: FaqCategory): void => {
      setPendingAction(action);
      setRequest(request);
      handleDetails(action);
    },
    [],
  );

  const handleDetails = (action: string) => {
    switch (action) {
      case CatOfFaqManagementAction.EDIT:
        setShowEdit(true);
        setTitle(FAQ_ACTION_CONTENT.EDIT.title);
        setContent(FAQ_ACTION_CONTENT.EDIT.content);
        break;
      case CatOfFaqManagementAction.DELETE:
        setTitle(FAQ_ACTION_CONTENT.DELETE.title);
        setContent(FAQ_ACTION_CONTENT.DELETE.content);
        break;
      default:
        break;
    }
  };

  const closeModal = useCallback(
    (): void => setPendingAction(CatOfFaqManagementAction.NONE),
    [],
  );
  const handlePendingAction = useCallback((): void => {
    if (pendingAction === CatOfFaqManagementAction.DELETE) {
      deleteCategoryOfFaq({ id: request?.id });
    }
    setPendingAction(CatOfFaqManagementAction.NONE);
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
      <FaqCategoryModal
        setShow={setShowCreate}
        show={showCreate}
        setSaveClicked={setSaveClicked}
      />
      {pageLoader ? (
        <LoadingSpinner extraClass="listing-spinner" />
      ) : (
        <Table
          columns={CatOfFaqTableHeaders}
          rows={listOfElements}
          onAction={handleAction}
          onSortChange={onSortChange}
          onFilterChange={onFilterChange}
          sortFilter={sortTableFilter}
          appliedfilters={ConvertToFiltersType(filterValue)}
        />
      )}
      <ConfirmationModal
        title={title}
        content={content}
        open={pendingAction === CatOfFaqManagementAction.DELETE}
        onClose={closeModal}
        onYes={handlePendingAction}
      />
      {pendingAction === CatOfFaqManagementAction.EDIT && request ? (
        <FaqCategoryModal
          asset={request}
          setShow={setShowEdit}
          show={showEdit}
          setSaveClicked={setSaveClicked}
        />
      ) : (
        ''
      )}
    </div>
  );
}

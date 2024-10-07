'use client';

import {
  FilterPrefix,
  PaginationWithoutArgs,
  ServiceLocationResp,
  SortOrder,
  TableFilterStoreType,
  TableSortValueType,
} from '@/types';
import { useAppDispatch, useAppSelector } from '@/hooks';
import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  useDeleteServiceLocationMutation,
  useGetLocationsFromAdminMutation,
} from '@/service/serviceLocationApi';

import { Button } from '@/React-Bootstrap';
import ConfirmationModal from '@/components/ConfirmationModal';
import { ConvertToFiltersType } from '@/components/Table/TableFilters';
import { FAQ_ACTION_CONTENT } from 'constants/static';
import LoadingSpinner from '@/components/LoadingSpinner';
import LocationCreateUpdateModal from '../modal/ServiceLocationModal';
import { LocationManagementAction } from '../../types';
import PaginationList from '@/features/pagination/components/PaginationList';
import { ServiceLocationHeaders } from './Column';
import { Table } from '@/components/Table';
import { setPageLoader } from '@/segments/loading.Slice';
import { showToast } from '@/toast';
import usePagination from '@/features/pagination/hooks/usePagination';

export default function ServiceLocationTable() {
  const [listOfElements, setListOfElements] = useState<ServiceLocationResp[]>(
    [],
  );
  const [saveClicked, setSaveClicked] = useState<boolean>(false);
  const [getLocationsFromAdmin, response] = useGetLocationsFromAdminMutation();
  const [request, setRequest] = useState<ServiceLocationResp>();
  const dispatch = useAppDispatch();

  const [pendingAction, setPendingAction] = useState<LocationManagementAction>(
    LocationManagementAction.NONE,
  );

  const [title, setTitle] = useState<string>('');
  const [content, setContent] = useState<string>('');
  const { pageLoader } = useAppSelector((state) => state.loadingSlice);
  const [showModal, setShowModal] = useState(false);
  const [deleteServiceLocation, responseOfDel] =
    useDeleteServiceLocationMutation();

  const [sortTableFilter, setSortTableFilter] = useState<TableSortValueType>(
    {},
  );
  const [filterValue, setFilterValue] = useState<TableFilterStoreType>({});

  const onSortChange = useCallback(
    (name: keyof ServiceLocationResp, order: SortOrder) => {
      if (order === SortOrder.none) {
        setSortTableFilter({});
        return;
      }
      setSortTableFilter({ [name]: order });
    },
    [],
  );

  const onFilterChange = useCallback(
    (name: keyof ServiceLocationResp, val: string) => {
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
    usePagination<PaginationWithoutArgs>(getLocationsFromAdmin, filterArgs);

  useEffect(() => {
    setFuncArgs(filterArgs);
  }, [filterArgs, saveClicked]);

  useEffect(() => {
    if (response.isLoading) {
      dispatch(setPageLoader(true));
    } else if (response.isError) {
      if ('data' in response.error) {
        showToast(response.error.data.message, 'error');
        return;
      }
    } else if (response.isSuccess) {
      if (Array.isArray(response.data)) {
        // It's an array of ServiceLocationResp[], so you can update your state accordingly
        setListOfElements(response.data as ServiceLocationResp[]);
        setPageInfo(response.data.pageInfo);
      } else if ('data' in response.data && response.data.data) {
        // It's a Response<ServiceLocationResp[]> type, so you can access response.data.data
        setListOfElements(response.data.data);
      }
      dispatch(setPageLoader(false));
    }
  }, [response, listOfElements]);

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
    (action: LocationManagementAction, request: ServiceLocationResp): void => {
      setPendingAction(action);
      setRequest(request);
      handleDetails(action);
    },
    [],
  );

  const handleDetails = useCallback((action: string) => {
    switch (action) {
      case LocationManagementAction.EDIT:
        setShowModal(true);
        setTitle(FAQ_ACTION_CONTENT.EDIT.title);
        setContent(FAQ_ACTION_CONTENT.EDIT.content);
        break;
      case LocationManagementAction.DELETE:
        setTitle(FAQ_ACTION_CONTENT.DELETE.title);
        setContent(FAQ_ACTION_CONTENT.DELETE.content);
        break;
      default:
        break;
    }
  }, []);

  const closeModal = useCallback(
    (): void => setPendingAction(LocationManagementAction.NONE),
    [],
  );
  const handlePendingAction = useCallback((): void => {
    if (pendingAction === LocationManagementAction.DELETE) {
      request?.id && deleteServiceLocation({ id: request.id });
    }
    setPendingAction(LocationManagementAction.NONE);
  }, [pendingAction, request]);

  const handleShow = useCallback(() => {
    setShowModal(true);
  }, []);

  useEffect(() => {
    if (!showModal) {
      setRequest(undefined);
    }
  }, [showModal]);

  return (
    <>
      <div className="header-container header-with-btn mb-4">
        <h1 className="page-header">Service Location</h1>
        <Button className="btn btn-primary me-0" onClick={handleShow}>
          <span className="icon">+</span>
          Create
        </Button>
      </div>
      {pageLoader ? (
        <LoadingSpinner extraClass="listing-spinner" />
      ) : (
        <>
          <Table
            columns={ServiceLocationHeaders}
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
      )}
      <ConfirmationModal
        title={title}
        content={content}
        open={pendingAction === LocationManagementAction.DELETE}
        onClose={closeModal}
        onYes={handlePendingAction}
      />
      <LocationCreateUpdateModal
        location={request}
        setShow={setShowModal}
        show={showModal}
        setSaveClicked={setSaveClicked}
      />
    </>
  );
}

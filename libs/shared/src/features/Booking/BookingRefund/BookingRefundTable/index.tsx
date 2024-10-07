'use client';

import {
  FilterPrefix,
  PaginationWithoutArgs,
  SortOrder,
  TableFilterStoreType,
  TableSortValueType,
} from '@/types';
import { useCallback, useEffect, useMemo, useState } from 'react';

import { ConvertToFiltersType } from '@/components/Table/TableFilters';
import { IRefundResp } from '@/features/Booking/types';
import PaginationList from '@/features/pagination/components/PaginationList';
import { ROLES } from '@/features/authentication/types';
import { RefundTableHeaders } from './Column';
import { Table } from '@/components/Table';
import { getFilteredHeaders } from 'lib/helper/functional';
import { useGetAllRefundsMutation } from '@/service/bookingApi';
import usePagination from '@/features/pagination/hooks/usePagination';
import useResponse from 'hooks/useResponse';

type BookingRefundTableProps = {
  role: ROLES;
  assetId?: string;
  bookingNumber?: string;
};

export default function BookingRefundTable({
  role,
  assetId,
  bookingNumber,
}: BookingRefundTableProps) {
  const [getAllRefunds, response] = useGetAllRefundsMutation();
  const [filterValue, setFilterValue] = useState<TableFilterStoreType>({});
  const [sortTableFilter, setSortTableFilter] = useState<TableSortValueType>(
    {},
  );

  const data = useResponse({
    response,
    ShowErrorToast: true,
  });

  const filterArgs = useMemo(() => {
    return {
      // url: APIS_ENDPOINTS.bookingsRefundRequest.ALL_REFUND_REQUESTS,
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
  }, [filterValue, sortTableFilter]);

  const { pageInfo, setPageInfo, setFuncArgs, jump, prev, next } =
    usePagination<PaginationWithoutArgs>(getAllRefunds, filterArgs);

  useEffect(() => {
    setFuncArgs(filterArgs);
  }, [filterArgs, setFuncArgs]);

  useEffect(() => {
    if (assetId) {
      setFilterValue({ assetId });
    }
    if (bookingNumber) {
      setFilterValue({ bookingNumber });
    }
  }, [assetId, bookingNumber]);

  const onSortChange = useCallback(
    (name: keyof IRefundResp, order: SortOrder) => {
      if (order === SortOrder.none) {
        setSortTableFilter({});
        return;
      }
      setSortTableFilter({ [name]: order });
    },
    [],
  );

  const onFilterChange = useCallback((name: keyof IRefundResp, val: string) => {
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
  }, []);

  const updateRefetch = useCallback(
    (bool: boolean) => {
      getAllRefunds({});
    },
    [getAllRefunds],
  );

  useEffect(() => {
    if (data && data.pageInfo) {
      setPageInfo(data.pageInfo);
    }
  }, [data, setPageInfo]);

  const getHeaders = useCallback(() => {
    if (bookingNumber) {
      return getFilteredHeaders({
        headers: RefundTableHeaders(updateRefetch, role),
        filterKey: ['bookingNumber', 'assetName', 'userName'],
      });
    } else if (assetId) {
      return getFilteredHeaders({
        headers: RefundTableHeaders(updateRefetch, role),
        filterKey: ['assetName'],
      });
    }

    return RefundTableHeaders(updateRefetch, role);
  }, [bookingNumber, assetId, updateRefetch]);

  return (
    <div className="vendor-table-scroll">
      <Table
        onSortChange={onSortChange}
        onFilterChange={onFilterChange}
        sortFilter={sortTableFilter}
        appliedfilters={ConvertToFiltersType(filterValue)}
        columns={getHeaders()}
        rows={response?.data && response.data.data ? response.data.data : []}
        isLoading={response?.isLoading}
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
    </div>
  );
}

import { Table } from '@/components/Table';
import { RefundDataTableHeaders } from './Column';
import { useGetPayoutsMutation } from '@/service/adminApiServices/transactionsManagement';
import { useEffect, useMemo, useState } from 'react';
import useResponse from 'hooks/useResponse';
import { ROLES } from '@/features/authentication/types';
import { PaginationWithoutArgs } from 'types/pagination';
import usePagination from '@/features/pagination/hooks/usePagination';
import PaginationList from '@/features/pagination/components/PaginationList';
import { PayoutInfoItem } from '../../types';
import {
  FilterPrefix,
  SortOrder,
  TableFilterStoreType,
  TableSortValueType,
} from '@/types';
import LoadingSpinner from '@/components/LoadingSpinner';
import { ConvertToFiltersType } from '@/components/Table/TableFilters';

const AllPayoutTable = ({ role }: { role: ROLES }) => {
  const [getAllPayouts, response] = useGetPayoutsMutation();
  const { data } = useResponse({ response });
  const [filterValue, setFilterValue] = useState<TableFilterStoreType>({});
  const [sortTableFilter, setSortTableFilter] = useState<TableSortValueType>(
    {},
  );
  const onSortChange = (name: keyof PayoutInfoItem, order: SortOrder) => {
    if (order === SortOrder.none) {
      setSortTableFilter({});
      return;
    }
    setSortTableFilter({ [name]: order });
  };
  const onFilterChange = (name: keyof PayoutInfoItem, val: string) => {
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
      wantDataOnly: false,

      page: 1,
      limit: 10,
      ...(Object.keys(filterValue).length && {
        where: JSON.stringify(filterValue),
      }),
      ...(Object.keys(sortTableFilter).length && {
        sort: JSON.stringify([sortTableFilter]),
      }),
    };
  }, [sortTableFilter, filterValue]);
  const { pageInfo, setPageInfo, setFuncArgs, jump, prev, next } =
    usePagination<PaginationWithoutArgs>(getAllPayouts, filterArgs);
  useEffect(() => {
    setFuncArgs(filterArgs);
  }, [filterArgs]);

  useEffect(() => {
    if (response.isSuccess) {
      setPageInfo(response.data.pageInfo);
    }
  }, [response]);
  if (response.isLoading) {
    return <LoadingSpinner extraClass="listing-spinner" />;
  }
  return (
    <div className="form-card">
      {/* this will be used later when data will come for this component */}
      {/* <PayoutAggregetedDetails /> */}
      <Table
        customClass="no-shadow-table"
        onSortChange={onSortChange}
        onFilterChange={onFilterChange}
        columns={RefundDataTableHeaders}
        rows={data ?? []}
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
      ) : null}
    </div>
  );
};

export default AllPayoutTable;

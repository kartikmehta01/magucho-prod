import { Table } from '@/components/Table';
import { OrderDataTableHeaders } from './Column';
import { ROLES } from '@/features/authentication/types';
import { useGetAllTransactionsMutation } from '@/service/adminApiServices/transactionsManagement';
import useResponse from 'hooks/useResponse';
import { useEffect, useMemo, useState } from 'react';
import usePagination from '@/features/pagination/hooks/usePagination';
import { PaginationWithoutArgs } from 'types/pagination';
import PaginationList from '@/features/pagination/components/PaginationList';
import {
  FilterPrefix,
  SortOrder,
  TableFilterStoreType,
  TableSortValueType,
} from '@/types';
import { TransactionViewItem } from '../../types';
import LoadingSpinner from '@/components/LoadingSpinner';
import { ConvertToFiltersType } from '@/components/Table/TableFilters';

const AllTransactionsTable = ({
  role,
  startDate,
  endDate,
  setSummeryData,
}: {
  role: ROLES;
  startDate: string;
  endDate: string;
  setSummeryData: React.Dispatch<
    React.SetStateAction<TransactionViewItem[] | undefined>
  >;
}) => {
  const [getAllTransactions, response] = useGetAllTransactionsMutation();
  const { data } = useResponse({ response });

  const [filterValue, setFilterValue] = useState<TableFilterStoreType>({});
  const [sortTableFilter, setSortTableFilter] = useState<TableSortValueType>(
    {},
  );
  const onSortChange = (name: keyof TransactionViewItem, order: SortOrder) => {
    if (order === SortOrder.none) {
      setSortTableFilter({});
      return;
    }
    setSortTableFilter({ [name]: order });
  };
  const onFilterChange = (name: keyof TransactionViewItem, val: string) => {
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
      ...(startDate ? { startDate } : {}),
      ...(endDate ? { endDate } : {}),
    };
  }, [filterValue, sortTableFilter, startDate, endDate]);
  const { pageInfo, setPageInfo, setFuncArgs, jump, prev, next } =
    usePagination<PaginationWithoutArgs>(getAllTransactions, filterArgs);
  useEffect(() => {
    setFuncArgs(filterArgs);
  }, [filterArgs]);

  useEffect(() => {
    if (response.isSuccess) {
      setPageInfo(response.data.pageInfo);
      setSummeryData(response.data?.addittionalData);
    }
  }, [response]);
  if (response.isLoading) {
    return <LoadingSpinner extraClass="listing-spinner" />;
  }

  return (
    <>
      <div className="vendor-table-scroll admin-max-table">
        <Table
          onSortChange={onSortChange}
          onFilterChange={onFilterChange}
          customClass="no-shadow-table"
          columns={OrderDataTableHeaders}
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
        ) : (
          ''
        )}
      </div>
    </>
  );
};

export default AllTransactionsTable;

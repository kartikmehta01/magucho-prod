import { useCallback, useContext, useEffect, useMemo, useState } from 'react';
import useResponse from 'hooks/useResponse';
import { useGetTransactionViewMutation } from '@/service/adminApiServices/transactionsManagement';
import {
  FilterPrefix,
  SortOrder,
  TableFilterStoreType,
  TableSortValueType,
} from '@/types';
import { TransactionViewItem } from '@/features/admin/types';
import { Table } from '@/components/Table';
import { PayoutContext } from './PayoutContextProvider';
import { FilteredPayoutDataTableHeaders } from './Column';
import { formatDateToISO } from 'lib/helper/functional';
import { transformData } from '../../constant/helper';
import { ConvertToFiltersType } from '@/components/Table/TableFilters';

const PayoutTable = ({
  id,
  setData,
  startDate,
  endDate,
}: {
  id: string;
  endDate: string;
  startDate: string;
  setData: (data: TransactionViewItem[]) => void;
}) => {
  const [getPayoutData, response] = useGetTransactionViewMutation();
  const { data, isSuccess } = useResponse({ response, isResponseOnly: true });
  const [rows, setRows] = useState<TransactionViewItem[]>();
  const [filterValue, setFilterValue] = useState<TableFilterStoreType>({});
  const [sortTableFilter, setSortTableFilter] = useState<TableSortValueType>(
    {},
  );
  const filterArgs = useMemo(() => {
    return {
      wantDataOnly: false,
      startDate: formatDateToISO(startDate),
      endDate: formatDateToISO(endDate),
      ...(Object.keys(filterValue).length && {
        where: JSON.stringify(filterValue),
      }),
      ...(Object.keys(sortTableFilter).length && {
        sort: JSON.stringify([sortTableFilter]),
      }),
      companyId: id,
    };
  }, [filterValue, sortTableFilter, startDate, endDate, id]);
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
  const context = useContext(PayoutContext);

  const handleAddAll = useCallback(() => {
    if (data?.data?.data) {
      context?.handleAddAll(transformData(data.data.data));
    }
  }, [context, data, context?.allRows]);
  useEffect(() => {
    if (data?.data?.data) {
      context?.handleDeleteAll();
    }
  }, [data]);
  useEffect(() => {
    if (context) {
      context?.handleLength(data?.data?.data?.length ?? 0);
    }
  }, [context, data]);
  useEffect(() => {
    if (id && startDate && endDate) {
      getPayoutData(filterArgs);
    }
  }, [filterArgs, startDate, endDate, id]);
  const handleDeleteAll = useCallback(() => {
    if (context) {
      context.handleDeleteAll();
    }
  }, [context]);
  useEffect(() => {
    if (setData && isSuccess && data?.data?.data) {
      setData(data.data.data);
      setRows(data.data.data);
    }
  }, [data, isSuccess]);
  return (
    <Table
      isLoading={data?.data?.data === undefined ? true : false}
      handleDeleteAll={handleDeleteAll}
      handleAddAll={handleAddAll}
      columns={FilteredPayoutDataTableHeaders}
      rows={rows ?? []}
      onSortChange={onSortChange}
      onFilterChange={onFilterChange}
      sortFilter={sortTableFilter}
      appliedfilters={ConvertToFiltersType(filterValue)}
      customClass="admin-payout-table"
    />
  );
};

export default PayoutTable;

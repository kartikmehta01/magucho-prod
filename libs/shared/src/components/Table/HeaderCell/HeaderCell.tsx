import {
  ColumnDefinition,
  Identifiable,
  TableSortValueType,
} from '../../../types/table';

import AllCheckboxControl from '@/features/admin/Transactions/Payouts/PayoutTable/AllCheckboxControl';
import { FilterButton } from '../FilterButton';
import { OptionsProps } from '@/elements/Select';
import React from 'react';
import { SortIndicator } from '../SortIndicator';
import { SortOrder } from '@/types';

interface Props<T extends Identifiable> {
  readonly column: ColumnDefinition<T>;
  options?: OptionsProps[];
  onSortChange?(name: keyof T, sortOrder: SortOrder): void;
  onFilterChange?(name: keyof T, value: string): void;
  sortFilter?: TableSortValueType;
  filterValue?: string;
  handleDeleteAll?: () => void;
  handleAddAll?: () => void;
}

function HeaderCell<T extends Identifiable>(
  {
    column,
    onSortChange,
    onFilterChange,
    handleDeleteAll,
    handleAddAll,
    sortFilter,
    filterValue,
    options,
  }: Props<T>,
  ref: React.ForwardedRef<HTMLDivElement>,
): React.ReactElement | null {
  const columnSorting = () => {
    if (!sortFilter) {
      onSortChange?.(column.name, SortOrder.ascending);
      return;
    }
    if (column.name === Object.keys(sortFilter)[0]) {
      switch (sortFilter[column.name as string]) {
        case SortOrder.descending:
          onSortChange?.(column.name, SortOrder.none);
          break;
        case SortOrder.ascending:
          onSortChange?.(column.name, SortOrder.descending);
          break;
        case SortOrder.none:
          onSortChange?.(column.name, SortOrder.ascending);
          break;
      }
    } else {
      onSortChange?.(column.name, SortOrder.ascending);
      return;
    }
  };

  const columnFilter = (val: string) => {
    onFilterChange && onFilterChange(column.name, val);
  };
  return (
    <div ref={ref} className="th" style={{ width: column.width }}>
      <div>
        {column.label} {column?.currency && `(${column.currency})`}
      </div>
      {column.sortable && (
        <SortIndicator
          sortOrder={sortFilter ? Object.values(sortFilter)[0] : SortOrder.none}
          isSorted={
            sortFilter ? Object.keys(sortFilter)[0] === column.name : false
          }
          columnSorting={columnSorting}
        />
      )}
      {column.filterType && (
        <FilterButton
          isPrefix={column?.isPrefix}
          value={filterValue}
          filterType={column.filterType}
          disabledOption={column?.disabledOption}
          columnFilter={columnFilter}
          columnLabel={column.label}
          options={options}
        />
      )}
      {column.checkable && (
        <AllCheckboxControl
          handleDeleteAll={handleDeleteAll}
          handleAddAll={handleAddAll}
        />
      )}
    </div>
  );
}

export default React.forwardRef<HTMLDivElement, Props<any>>(HeaderCell);

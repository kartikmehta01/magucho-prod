import {
  ColumnDefinition,
  FilterOptionsType,
  FilterValueType,
  Identifiable,
  SortOrder,
  Sorting,
  TableSortValueType,
} from '@/types';

import HeaderCell from '../HeaderCell/HeaderCell';
import React from 'react';

interface Props<T extends Identifiable> {
  readonly columns: ReadonlyArray<ColumnDefinition<T>>;
  onFilterChange?(name: keyof T, val: string): void;
  onSortChange?(name: keyof T, order: SortOrder): void;
  sortFilter?: TableSortValueType;
  appliedfilters?: FilterValueType;
  handleDeleteAll?: () => void;
  handleAddAll?: () => void;
}

export function TableHead<T extends Identifiable>({
  columns,
  onSortChange,
  onFilterChange,
  sortFilter,
  appliedfilters,
  handleDeleteAll,
  handleAddAll,
}: Props<T>): React.ReactElement {
  return (
    <div className="table-head">
      <div className="table-row">
        {columns.map(
          (column: ColumnDefinition<T>): React.ReactElement => (
            <React.Fragment key={column.label}>
              <HeaderCell
                handleAddAll={handleAddAll}
                handleDeleteAll={handleDeleteAll}
                column={column}
                onSortChange={onSortChange}
                onFilterChange={onFilterChange}
                sortFilter={sortFilter}
                filterValue={
                  appliedfilters?.[column.name as string] ?? undefined
                }
                options={column?.options ?? undefined}
              />
            </React.Fragment>
          ),
        )}
      </div>
    </div>
  );
}

import {
  ChildrenRows,
  ColumnDefinition,
  FilterValueType,
  Identifiable,
  SortOrder,
  TableSortValueType,
} from '@/types';

import { ActionExecutorContext } from './ActionExecuterContext';
import { Form } from 'react-bootstrap';
import LoadingSpinner from '../LoadingSpinner';
import React from 'react';
import { TableBody } from './TableBody';
import { TableColumns } from './TableColumn';
import { TableHead } from './TableHead';
import { useBoundingRectangle } from '../../hooks/useBoundingRectangle';

interface Props<T extends Identifiable, A extends Identifiable = any> {
  columns: ReadonlyArray<ColumnDefinition<T>>;
  rows: readonly T[];
  customClass?: string;
  rowChildren?: Record<string, ChildrenRows<A>>;
  onSortChange?(name: keyof T, order: SortOrder): void;
  onFilterChange?(name: keyof T, val: string): void;
  onRowClick?(row: T): void;
  onAction?(action: A, user: T): void;
  sortFilter?: TableSortValueType;
  appliedfilters?: FilterValueType;
  handleDeleteAll?: () => void;
  handleAddAll?: () => void;
  isLoading?: boolean;
  scrollable?: boolean;
  tableHeader?: string;
}

export function Table<T extends Identifiable, A extends Identifiable>({
  columns,
  rows,
  rowChildren,
  onSortChange,
  onRowClick,
  onAction,
  onFilterChange,
  sortFilter,
  customClass = '',
  appliedfilters,
  handleDeleteAll,
  handleAddAll,
  scrollable,
  isLoading,
  tableHeader,
}: Props<T>): React.ReactElement {
  const [containerReference, boundingRectangle] =
    useBoundingRectangle<HTMLTableElement>();
  const handleAction = React.useCallback(
    (key: A, row: T): void => onAction?.(key, row),
    [onAction],
  );
  return (
    <ActionExecutorContext.Provider value={handleAction}>
      <div
        className={`table-container product-table ${customClass}`}
        ref={containerReference}
      >
        {tableHeader && <Form.Label>{tableHeader}</Form.Label>}
        <TableColumns columns={columns} boundingRectangle={boundingRectangle} />
        <TableHead
          handleDeleteAll={handleDeleteAll}
          handleAddAll={handleAddAll}
          columns={columns}
          onSortChange={onSortChange}
          onFilterChange={onFilterChange}
          sortFilter={sortFilter}
          appliedfilters={appliedfilters}
        />
        <div>
          <TableColumns
            columns={columns}
            boundingRectangle={boundingRectangle}
          />
          {isLoading && <LoadingSpinner extraClass="listing-spinner" />}
          {rows?.length && !isLoading ? (
            <TableBody
              columns={columns}
              rows={rows}
              rowChildren={rowChildren}
              scrollable={scrollable}
            />
          ) : (
            !isLoading && (
              <div
                style={{
                  justifyContent: 'center',
                  display: 'flex',
                  alignItems: 'center',
                  height: '200px',
                }}
              >
                Looks like you haven’t added a time slot yet. Please specify the time, if this isn't a full-day event.
              </div>
            )
          )}
        </div>
      </div>
    </ActionExecutorContext.Provider>
  );
}

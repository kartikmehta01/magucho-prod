import { ChildrenRows, ColumnDefinition, Identifiable } from '@/types';

import React from 'react';
import { TableRow } from '../TableRow';

interface Props<T extends Identifiable, R extends Identifiable = any> {
  readonly columns: ReadonlyArray<ColumnDefinition<T>>;
  readonly rows: readonly T[];
  scrollable?: boolean;

  readonly rowChildren?: Record<string, ChildrenRows<R>>;

  onRowClick?(row: T): void;
}

export function TableBody<T extends Identifiable>({
  rows,
  columns,
  scrollable,
}: Props<T>): React.ReactElement {
  return (
    <div className={`table-body ${scrollable ? 'scroll' : ''}`}>
      {rows.map(
        (row: T): React.ReactElement => (
          <TableRow key={row.id} columns={columns} row={row} />
        ),
      )}
    </div>
  );
}

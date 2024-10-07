// import styles from 'components/table/table.module.scss';
import { ColumnDefinition, ColumnType, Identifiable } from '@/types';
import React from 'react';

import { CellRenderer } from '../CellRenderer';
import { Tooltip as ReactTooltip } from 'react-tooltip';
import { checkInclude, formatDate } from 'lib/helper/functional';
import moment, { Moment } from 'moment';
interface Props<T extends Identifiable, R> {
  readonly columns: ReadonlyArray<ColumnDefinition<T>>;
  readonly row: T;
  onClick?(row: T): void;
}

export function TableRow<
  T extends Identifiable,
  R extends Identifiable = never,
>({ row, columns }: Props<T, R>): React.ReactElement {
  return (
    <div className="table-row">
      {columns.map(
        (column: ColumnDefinition<T>): React.ReactElement => (
          <div
            key={column.label}
            className="td"
            style={{ width: column.width }}
          >
            {!checkInclude<T>(column) && row[column.name] ? (
              <div data-tooltip-id={`row-tooltip-${row?.id}-${column?.label}`}>
                <CellRenderer
                  column={column}
                  value={row[column.name]}
                  row={row}
                />
              </div>
            ) : (
              <CellRenderer
                column={column}
                value={row[column.name]}
                row={row}
              />
            )}
            {(column.isShowTooltip === undefined || column.isShowTooltip) &&
              column &&
              row?.id && (
                <ReactTooltip
                  className="z-9"
                  id={`row-tooltip-${row?.id}-${column?.label}`}
                  place="bottom"
                  clickable={true}
                  content={
                    column.type === ColumnType.date && row[column?.name]
                      ? formatDate(moment(row[column?.name] as Moment))
                      : `${row[column?.name]}`
                  }
                />
              )}
          </div>
        ),
      )}
    </div>
  );
}

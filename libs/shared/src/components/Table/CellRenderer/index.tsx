import {
  ColumnDefinition,
  ColumnType,
  Identifiable,
  transformType,
} from '@/types';

import React from 'react';
import { extractTimeFromDateString, shortenPara } from 'lib/helper/functional';
import { generateLabel } from '@/features/Booking/constant/static';

interface Props<T extends Identifiable> {
  readonly column: ColumnDefinition<T>;
  readonly row: T;
  readonly value: T[keyof T] | null;
}

export function CellRenderer<T extends Identifiable>({
  column,
  value,
  row,
}: Props<T>): React.ReactElement | null | undefined {
  const defaultLocale = 'en-GB';
  // Value should NEVER be undefined
  if (value === null || value === undefined) {
    if (column.type !== ColumnType.level && column.type !== ColumnType.custom) {
      return <div>-</div>;
    }
  }

  switch (column.type) {
    case ColumnType.date:
      if (column.isTime && row) {
        return (
          <>
            {generateLabel(value as string) +
              ' ' +
              extractTimeFromDateString(value as string)}
          </>
        );
      } else {
        return <>{generateLabel(value as string)}</>;
      }

    case ColumnType.level:
      return (
        <div>
          <span>{value ? `${value}` : '-'}</span>
        </div>
      );
    case ColumnType.text:
      if (typeof value !== 'string') {
        throw new Error(
          `attempting to render a non-string in a text cell: ( ${String(
            column.name,
          )}) ${value}`,
        );
      } else {
        // Needs to be a div, or else alignment won't work
        switch (column.transform) {
          case transformType.UPPERCASE:
            return (
              <div className="text-two-line">
                {value !== 'null' ? value.toLocaleUpperCase() : '--'}
              </div>
            );
          case transformType.BOLD:
            return (
              <div className="text-two-line fw-bold">
                {value !== 'null' ? value : '--'}
              </div>
            );
          case transformType.SHORTEN_BOLD:
            return (
              <div className="text-two-line fw-bold">
                {shortenPara(value, 50)}
              </div>
            );
          case transformType.SHORTEN:
            return (
              <div className="text-two-line">{shortenPara(value, 50)}</div>
            );
          default:
            return (
              <div className="text-two-line">
                {value !== 'null' ? value : '--'}
              </div>
            );
        }
      }
    case ColumnType.numeric:
      if (typeof value !== 'number') {
        throw new Error(
          `attempting to render a non-numeric in a numeric cell: (${String(
            column.name,
          )}) ${value}`,
        );
      } else {
        const formatted = value.toLocaleString(defaultLocale, {
          maximumFractionDigits: column.precision,
          minimumFractionDigits: column.precision,
        });

        return <div>{formatted}</div>;
      }
    case ColumnType.percent:
      if (typeof value !== 'number') {
        throw new Error(
          `attempting to render a non-numeric in a numeric cell: (${String(
            column.name,
          )}) ${value}`,
        );
      } else {
        const formatted = value.toLocaleString(defaultLocale, {
          style: 'percent',
          maximumFractionDigits: column.precision,
          minimumFractionDigits: column.precision,
        });

        return <div>{formatted}</div>;
      }
    case ColumnType.custom:
      return <>{column.render(row)}</>;
  }
}

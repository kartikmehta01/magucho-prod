import { ColumnDefinition, Identifiable } from '@/types';
import React, { useMemo } from 'react';

interface Props<T extends Identifiable> {
  readonly columns: ReadonlyArray<ColumnDefinition<T>>;
  readonly boundingRectangle: DOMRect;
}

// This will be used later to create a column according to the specified width and Weight

export function TableColumns<T extends Identifiable>({
  columns,
  boundingRectangle,
}: Props<T>): React.ReactElement | null {
  const totalWeight = useMemo(
    (): number =>
      columns.reduce(
        (totalWeight: number, column: ColumnDefinition<T>): number => {
          if (column.width !== undefined) {
            return totalWeight;
          } else if (column.weight === undefined) {
            return totalWeight + 1;
          } else {
            return totalWeight + column.weight;
          }
        },
        0,
      ),
    [columns],
  );

  const fixedColumnsWidth = useMemo(
    (): number =>
      columns.reduce((width: number, column: ColumnDefinition<T>): number => {
        if (column.width === undefined) {
          return width;
        } else {
          return width + Number(column.width) || 100;
        }
      }, 0),
    [columns],
  );

  const availableWidth = useMemo(
    (): number => boundingRectangle.width - fixedColumnsWidth,
    [boundingRectangle.width, fixedColumnsWidth],
  );

  return null;
}

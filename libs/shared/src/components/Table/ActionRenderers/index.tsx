import React from 'react';
import { ActionButtons } from '../ActionButtons';
import { CellRenderer, EnumLike, Identifiable } from '@/types';
export interface TableActionDescriptor {
  readonly label: string;
  readonly color: string;
  readonly link?: string;
  readonly backgroundColor?: string;
  readonly paramkey?: string;
  readonly isSearchParam?: boolean;
  readonly isId?: boolean;
  readonly idKey?: string;
  readonly activeStepLink?: string;
  readonly isParamLink?: boolean;
  readonly isDisabled?: boolean;
  readonly isUrlWithId?: boolean;
  readonly queryId?: string;
  readonly queryKey?: string;
}

export function actionsRenderer<
  T extends Identifiable,
  A extends EnumLike,
>(labels: {
  [key in A]: TableActionDescriptor;
}): CellRenderer<T> {
  return function ActionsRenderer(row: T): React.ReactNode {
    return <ActionButtons row={row} labels={labels} />;
  };
}

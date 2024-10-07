import {
  ActionExecutor,
  ActionExecutorContext,
} from '../ActionExecuterContext';
import { ActionStateContext, ActionStateReader } from '../ActionContext';
import { EnumLike, Identifiable } from '@/types';

import ActionDropDown from '../DropDown';
import React from 'react';
import { TableActionButton } from '../TableActionButtons';
import { TableActionDescriptor } from '../ActionRenderers';

interface Props<T extends Identifiable, A extends EnumLike> {
  readonly row: T;
  readonly labels: { [key in A]: TableActionDescriptor };
}

export function ActionButtons<T extends Identifiable, A extends EnumLike>({
  row,
  labels,
}: Props<T, A>): React.ReactElement {
  const context = React.useContext<ActionStateReader<T> | null>(
    ActionStateContext,
  );

  const items: ReadonlyArray<[string, TableActionDescriptor]> =
    Object.entries(labels);
  const onAction: ActionExecutor<T, A> | null = React.useContext(
    ActionExecutorContext,
  );
  if (onAction === null) {
    console.warn('action context not available');
  }
  return (
    <ActionDropDown>
      <div>
        {items
          .filter(([key]: [string, TableActionDescriptor]): boolean => {
            return context?.isEnabled(key as A, row) ?? true;
          })
          .map(
            ([key, action]: [
              string,
              TableActionDescriptor,
            ]): React.ReactElement => {
              return (
                <TableActionButton
                  key={key}
                  paramkey={action?.paramkey}
                  isParamLink={action?.isParamLink}
                  label={action.label}
                  link={action?.link}
                  isId={action?.isId}
                  isSearchParam={action?.isSearchParam}
                  slug={row?.slug}
                  activeStepLink={action?.activeStepLink}
                  idKey={action?.idKey}
                  isUrlWithId={action?.isUrlWithId}
                  id={
                    row[action?.idKey as keyof Identifiable] !== undefined
                      ? row[action?.idKey as keyof Identifiable]
                      : row?.id || row?.slug
                  }
                  color={'white'}
                  queryKey={action?.queryKey}
                  queryId={
                    row
                      ? action?.queryKey
                        ? row[action.queryKey as keyof Identifiable]
                        : undefined
                      : undefined
                  }
                  onClick={(): void => onAction?.(key as A, row)}
                  isDisabled={action.isDisabled}
                />
              );
            },
          )}
      </div>
    </ActionDropDown>
  );
}

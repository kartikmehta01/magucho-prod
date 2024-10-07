import { ColumnDefinition, ColumnType, TableFilterType } from '@/types';
import { FaqManagementAction, FaqType } from '../../../types';
import {
  TableActionDescriptor,
  actionsRenderer,
} from '@/components/Table/ActionRenderers';

import { transformType } from '@/types';
import { OptionsProps } from '@/elements/Select';

// Assuming you have defined the columns like this:-
export const actionLabels: {
  [key in FaqManagementAction]: TableActionDescriptor;
} = {
  [FaqManagementAction.EDIT]: {
    label: 'EDIT',
    color: 'black',
  },
  [FaqManagementAction.DELETE]: {
    label: 'DELETE',
    color: 'black',
  },
  [FaqManagementAction.NONE]: {
    label: 'NONE',
    color: 'black',
    isDisabled: true,
  },
};

export const FaqTableHeaders = (
  categoryOptions: OptionsProps[],
): ReadonlyArray<ColumnDefinition<FaqType>> => [
  {
    name: 'title',
    label: 'Question',
    width: '30%',
    type: ColumnType.text,
    transform: transformType.BOLD,
    filterType: TableFilterType.text,
  },
  {
    name: 'description',
    label: 'Answer',
    width: '40%',
    type: ColumnType.text,
    filterType: TableFilterType.text,
  },
  {
    name: 'category',
    label: 'Category of Question',
    width: '20%',
    type: ColumnType.text,
    filterType: TableFilterType.select,
    options: categoryOptions,
  },
  {
    name: 'id',
    label: 'Actions',
    width: '10%',
    isShowTooltip: false,
    type: ColumnType.custom,
    render: actionsRenderer<FaqType, FaqManagementAction>(actionLabels),
  },
];

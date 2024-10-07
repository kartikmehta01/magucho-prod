import { ColumnDefinition, ColumnType, TableFilterType } from '@/types';
import {
  TableActionDescriptor,
  actionsRenderer,
} from '@/components/Table/ActionRenderers';

import { CategoryItemWithId } from '@/types';
import { CategoryManagementAction } from '../../../types';
import { transformType } from '@/types';

// Assuming you have defined the columns like this:-
export const actionLabels: {
  [key in CategoryManagementAction]: TableActionDescriptor;
} = {
  [CategoryManagementAction.EDIT]: {
    label: 'EDIT',
    color: 'black',
  },
  [CategoryManagementAction.DELETE]: {
    label: 'DELETE',
    color: 'black',
  },
  [CategoryManagementAction.NONE]: {
    label: 'NONE',
    color: 'black',
    isDisabled: true,
  },
  [CategoryManagementAction.ADD]: {
    label: 'NONE',
    color: 'black',
    isDisabled: true,
  },
};

export const CategoryTableHeaders: ReadonlyArray<
  ColumnDefinition<CategoryItemWithId>
> = [
  {
    name: 'name',
    label: 'Name',
    width: '15%',
    type: ColumnType.text,
    transform: transformType.BOLD,
    sortable: true,
    filterType: TableFilterType.text,
  },
  {
    name: 'shortDescription',
    label: 'Short Description',
    width: '30%',
    type: ColumnType.text,
    filterType: TableFilterType.text,
  },
  {
    name: 'description',
    label: 'Description',
    width: '35%',
    type: ColumnType.text,
    filterType: TableFilterType.text,
  },
  {
    name: 'displayPriority',
    label: 'Display Priority',
    width: '10%',
    type: ColumnType.numeric,
    sortable: true,
    precision: 0,
  },
  {
    name: 'id',
    label: 'Actions',
    width: '10%',
    isShowTooltip: false,
    type: ColumnType.custom,
    render: actionsRenderer<CategoryItemWithId, CategoryManagementAction>(
      actionLabels,
    ),
  },
];

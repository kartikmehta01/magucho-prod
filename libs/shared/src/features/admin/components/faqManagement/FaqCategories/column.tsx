import { CatOfFaqManagementAction, FaqCategory } from '../../../types';
import { ColumnDefinition, ColumnType, TableFilterType } from '@/types';
import {
  TableActionDescriptor,
  actionsRenderer,
} from '@/components/Table/ActionRenderers';

import { transformType } from '@/types';

// Assuming you have defined the columns like this:-
export const actionLabels: {
  [key in CatOfFaqManagementAction]: TableActionDescriptor;
} = {
  [CatOfFaqManagementAction.EDIT]: {
    label: 'EDIT',
    color: 'black',
  },
  [CatOfFaqManagementAction.DELETE]: {
    label: 'DELETE',
    color: 'black',
  },
  [CatOfFaqManagementAction.NONE]: {
    label: 'NONE',
    color: 'black',
    isDisabled: true,
  },
};

export const CatOfFaqTableHeaders: ReadonlyArray<
  ColumnDefinition<FaqCategory>
> = [
  {
    name: 'name',
    label: 'Title',
    width: '90%',
    type: ColumnType.text,
    transform: transformType.BOLD,
    sortable: true,
    filterType: TableFilterType.text,
  },
  {
    name: 'id',
    label: 'Actions',
    width: '10%',
    isShowTooltip: false,
    type: ColumnType.custom,
    render: actionsRenderer<FaqCategory, CatOfFaqManagementAction>(
      actionLabels,
    ),
  },
];

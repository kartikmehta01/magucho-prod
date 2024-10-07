import { LocationManagementAction } from '../../types';
import {
  ColumnDefinition,
  ColumnType,
  ServiceLocationResp,
  TableFilterType,
} from '@/types';
import {
  TableActionDescriptor,
  actionsRenderer,
} from '@/components/Table/ActionRenderers';

import { transformType } from '@/types';

// Assuming you have defined the columns like this:-
export const actionLabels: {
  [key in LocationManagementAction]: TableActionDescriptor;
} = {
  [LocationManagementAction.EDIT]: {
    label: 'EDIT',
    color: 'black',
  },
  [LocationManagementAction.DELETE]: {
    label: 'DELETE',
    color: 'black',
  },
  [LocationManagementAction.NONE]: {
    label: 'NONE',
    color: 'black',
    isDisabled: true,
  },
};

export const ServiceLocationHeaders: ReadonlyArray<
  ColumnDefinition<ServiceLocationResp>
> = [
  {
    name: 'name',
    label: 'Name',
    width: '20%',
    type: ColumnType.text,
    transform: transformType.BOLD,
    sortable: true,
    filterType: TableFilterType.text,
  },
  {
    name: 'city',
    label: 'City',
    width: '20%',
    type: ColumnType.text,
    transform: transformType.BOLD,
    sortable: true,
    filterType: TableFilterType.text,
  },
  {
    name: 'state',
    label: 'State',
    width: '20%',
    type: ColumnType.text,
    sortable: true,
    filterType: TableFilterType.text,
  },
  {
    name: 'address',
    label: 'Address',
    width: '30%',
    type: ColumnType.text,
    sortable: true,
    filterType: TableFilterType.text,
  },
  {
    name: 'id',
    label: 'Actions',
    width: '10%',
    isShowTooltip: false,
    type: ColumnType.custom,
    render: actionsRenderer<ServiceLocationResp, LocationManagementAction>(
      actionLabels,
    ),
  },
];

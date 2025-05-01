import { ColumnDefinition, ColumnType } from '@/types';
import { SlotOptionManagementAction, SlotOptionResp } from '../../types';
import {
  TableActionDescriptor,
  actionsRenderer,
} from '@/components/Table/ActionRenderers';

import { get12HourTimeLabel } from '@/features/Booking/constant/static';
import { transformType } from '@/types';

// Assuming you have defined the columns like this:-
export const actionLabels: {
  [key in SlotOptionManagementAction]: TableActionDescriptor;
} = {
  [SlotOptionManagementAction.UPDATE]: {
    label: 'EDIT',
    color: 'black',
  },
  [SlotOptionManagementAction.DELETE]: {
    label: 'DELETE',
    color: 'black',
  },
  [SlotOptionManagementAction.NONE]: {
    label: 'NONE',
    color: 'black',
    isDisabled: true,
  },
};

export const SlotOptionTableHeaders: ReadonlyArray<
  ColumnDefinition<SlotOptionResp>
> = [
  {
    name: 'startTime',
    label: 'Start Time',
    width: '15%',
    isShowTooltip: false,
    type: ColumnType.custom,
    sortable: true,
    render: (item: SlotOptionResp): React.ReactNode => {
      return <p>{get12HourTimeLabel(item.startTime) ?? '-'}</p>;
    },
  },
  {
    name: 'endTime',
    label: 'End Time',
    width: '15%',
    isShowTooltip: false,
    type: ColumnType.custom,
    sortable: true,
    render: (item: SlotOptionResp): React.ReactNode => {
      return <p>{get12HourTimeLabel(item.endTime) ?? '-'}</p>;
    },
  },
  {
    name: 'quantity',
    label: 'Quantity',
    width: '10%',
    type: ColumnType.numeric,
    precision: 0,
    sortable: true,
  },
  {
    name: 'name',
    label: 'Name',
    width: '20%',
    type: ColumnType.text,
    transform: transformType.BOLD,
    sortable: true,
  },
  // {
  //   name: 'isDefault',
  //   label: 'is Default',
  //   width: '10%',
  //   type: ColumnType.custom,
  //   render: (item: SlotOptionResp): React.ReactNode => {
  //     return <p>{`${item.isDefault}`}</p>;
  //   },
  // },
  {
    name: 'isAllDay',
    label: 'Is All Day',
    width: '10%',
    type: ColumnType.custom,
    sortable: true,
    render: (item: SlotOptionResp): React.ReactNode => {
      return <p>{`${item.isAllDay}`}</p>;
    },
  },
  {
    name: 'id',
    label: 'Actions',
    width: '15%',
    isShowTooltip: false,
    type: ColumnType.custom,
    render: actionsRenderer<SlotOptionResp, SlotOptionManagementAction>(
      actionLabels,
    ),
  },
];

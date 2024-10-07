import { ColumnDefinition, ColumnType } from '@/types';
import { DaySlotManagementAction, DaySlotOptionResp } from '../../../types';
import {
  TableActionDescriptor,
  actionsRenderer,
} from '@/components/Table/ActionRenderers';

import { APPLICATION_ENDPOINTS } from 'constants/endpoints';
import Icon from '@/components/Icon';
import Link from 'next/link';
import { get12HourTimeLabel } from '@/features/Booking/constant/static';
import { transformType } from '@/types';

export const actionLabels: {
  [key in DaySlotManagementAction]: TableActionDescriptor;
} = {
  [DaySlotManagementAction.UPDATE]: {
    label: 'UPDATE',
    color: 'black',
  },
  [DaySlotManagementAction.ENABLE]: {
    label: 'ENABLE',
    color: 'black',
  },
  [DaySlotManagementAction.DISABLE]: {
    label: 'DISABLE',
    color: 'black',
  },
  [DaySlotManagementAction.NONE]: {
    label: 'NONE',
    color: 'black',
    isDisabled: true,
  },
  [DaySlotManagementAction.DELETE]: {
    label: 'NONE',
    color: 'black',
    isDisabled: true,
  },
  [DaySlotManagementAction.VIEW_BOOKINGS]: {
    label: 'View Bookings',
    color: 'black',
    paramkey: 'slotId',
    link: APPLICATION_ENDPOINTS.BOOKINGS,
    queryKey: 'starteDate',
    queryId: 'true',
  },
  [DaySlotManagementAction.VIEW_WAITLIST]: {
    label: 'View Waitlist',
    color: 'black',
  },
};

export const DaySlotOptionTableHeaders = (
  selectedDateString: string,
): ReadonlyArray<ColumnDefinition<DaySlotOptionResp>> => [
  {
    name: 'startTime',
    label: 'Start Time',
    width: '20%',
    isShowTooltip: false,
    type: ColumnType.custom,
    render: (item: DaySlotOptionResp): React.ReactNode => {
      return <p>{get12HourTimeLabel(item.startTime) ?? '-'}</p>;
    },
  },
  {
    name: 'endTime',
    label: 'End Time',
    width: '20%',
    type: ColumnType.custom,
    isShowTooltip: false,
    render: (item: DaySlotOptionResp): React.ReactNode => {
      return <p>{get12HourTimeLabel(item.endTime) ?? '-'}</p>;
    },
  },
  {
    name: 'isAllDay',
    label: 'Is All Day',
    width: '10%',
    type: ColumnType.custom,
    render: (item: DaySlotOptionResp): React.ReactNode => {
      return <p>{`${item.isAllDay}`}</p>;
    },
  },
  {
    name: 'bookedQuantity',
    label: 'Booked Quantity',
    width: '10%',
    type: ColumnType.numeric,
    precision: 0,
  },
  {
    name: 'quantity',
    label: 'Quantity',
    width: '10%',
    type: ColumnType.numeric,
    precision: 0,
  },
  {
    name: 'status',
    label: 'Status',
    width: '15%',
    type: ColumnType.text,
    transform: transformType.BOLD,
  },
  {
    name: 'id',
    label: 'Actions',
    width: '15%',
    isShowTooltip: false,
    type: ColumnType.custom,
    render: actionsRenderer<DaySlotOptionResp, DaySlotManagementAction>(
      actionLabels,
    ),
  },
  {
    name: 'isDefault',
    label: 'Actions',
    width: '15%',
    isShowTooltip: false,
    type: ColumnType.custom,
    render: (item: DaySlotOptionResp) => {
      const startTimeEndTime = get12HourTimeLabel(item.startTime)
        ? get12HourTimeLabel(item.startTime) +
            '-' +
            get12HourTimeLabel(item.endTime) ?? ''
        : get12HourTimeLabel(item.endTime) ?? '';
      let url = `${APPLICATION_ENDPOINTS.BOOKINGS}?slotId=${item.id}&starteDate=${selectedDateString}&startEndTime=${startTimeEndTime}`;
      return (
        <Link href={url}>
          <span className="material-symbols-outlined">
            <Icon name="View Bookings" height={15} width={15} />
          </span>{' '}
          View Bookings
        </Link>
      );
    },
  },
];

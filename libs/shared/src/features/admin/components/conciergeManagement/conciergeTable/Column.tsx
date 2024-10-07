import {
  ColumnDefinition,
  ColumnType,
  TableFilterType,
  transformType,
} from '@/types';
import {
  TableActionDescriptor,
  actionsRenderer,
} from '@/components/Table/ActionRenderers';

import {
  ConciergeItem,
  ConciergeManagementAction,
  StatusManagementActionUser,
} from '@/features/admin/types';
import {
  ConciergeStatusColors,
  ConciergestatusOptions,
} from '@/features/admin/constant/static';
import { GetDateInStringFormat, getStatusLabel } from 'lib/helper/functional';
import { TableStatusText } from '@/components/Table/TableStatusText';

// Assuming you have defined the columns like this:-
export const actionLabels: {
  [key in ConciergeManagementAction]: TableActionDescriptor;
} = {
  [ConciergeManagementAction.VIEW]: {
    label: 'View Details',
    color: 'black',
  },
  [ConciergeManagementAction.UPDATE]: {
    label: 'Update Status',
    color: 'black',
  },
  [ConciergeManagementAction.NONE]: {
    label: 'None',
    color: 'black',
  },
};
export const statusLabels: {
  [key in StatusManagementActionUser]: TableActionDescriptor;
} = {
  [StatusManagementActionUser.ENABLE]: {
    label: 'Active',
    color: 'white',
    backgroundColor: '#006826',
  },
  [StatusManagementActionUser.DISABLE]: {
    label: 'InActive',
    color: 'white',
    backgroundColor: '#C30000',
  },
  [StatusManagementActionUser.NONE]: {
    label: 'NONE',
    color: 'white',
    backgroundColor: '#C30000',
  },
};

export const ConciergeTableHeaders: ReadonlyArray<
  ColumnDefinition<ConciergeItem>
> = [
  {
    name: 'requestNumber',
    label: 'Request Id',
    width: '15%',
    type: ColumnType.text,
    filterType: TableFilterType.text,
  },
  {
    name: 'name',
    label: 'Full Name',
    width: '15%',
    type: ColumnType.text,
    filterType: TableFilterType.text,
  },
  {
    name: 'email',
    label: 'Email',
    width: '15%',
    type: ColumnType.text,
    transform: transformType.BOLD,
    filterType: TableFilterType.text,
  },
  {
    name: 'contactNumber',
    label: 'Phone Number',
    width: '15%',
    type: ColumnType.custom,
    filterType: TableFilterType.text,
    render: (item: ConciergeItem): React.ReactNode => {
      return <>{item.countryCode + '-' + item.contactNumber.toString()}</>;
    },
  },
  {
    name: 'status',
    label: 'Status',
    width: '15%',
    type: ColumnType.custom,
    filterType: TableFilterType.select,
    options: ConciergestatusOptions,
    render: (item: ConciergeItem) => {
      const statusAction = getStatusLabel(ConciergeStatusColors, item.status);
      return (
        <TableStatusText
          label={statusAction?.label}
          color={statusAction?.color}
          backgroundColor={statusAction?.backgroundColor}
        />
      );
    },
  },
  {
    name: 'createdAt',
    label: 'Created At',
    width: '10%',
    type: ColumnType.custom,
    sortable: true,
    render: (item: ConciergeItem): React.ReactNode => {
      return item.createdAt && GetDateInStringFormat(item.createdAt);
    },
  },
  {
    name: 'updatedAt',
    label: 'Updated At',
    width: '10%',
    type: ColumnType.custom,
    sortable: true,
    render: (item: ConciergeItem): React.ReactNode => {
      return item.updatedAt && GetDateInStringFormat(item.updatedAt);
    },
  },
  {
    name: 'id',
    label: 'Actions',
    width: '5%',
    isShowTooltip: false,
    type: ColumnType.custom,
    render: actionsRenderer<ConciergeItem, ConciergeManagementAction>(
      actionLabels,
    ),
  },
];

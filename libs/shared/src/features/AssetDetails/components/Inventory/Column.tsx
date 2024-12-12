import { ColumnDefinition, ColumnType } from '@/types';
import { InventoryItem, InventoryManagementAction } from '../../types';
import { TableActionDescriptor, actionsRenderer } from '@/components/Table/ActionRenderers';
import { TableStatusText } from '@/components/Table/TableStatusText';
import { AssetStatusLabels, statusColors } from '@/constants';
import { StatusManagementAction } from '@/types';

export const actionLabels: {
  [key in InventoryManagementAction]: TableActionDescriptor;
} = {
  [InventoryManagementAction.UPDATE]: {
    label: 'EDIT',
    color: 'black',
  },
  [InventoryManagementAction.DELETE]: {
    label: 'DELETE',
    color: 'black',
  },
  [InventoryManagementAction.NONE]: {
    label: 'NONE',
    color: 'black',
    isDisabled: true,
  },
};

const getStatusKey = (status: string) => {
  if (status === 'pending') {
    return StatusManagementAction.PENDING;
  }
  return status.toLowerCase() as keyof typeof statusColors;
};

const getStatusColors = (status: string) => {
  const statusKey = getStatusKey(status);
  return {
    background:
      statusColors[statusKey]?.backgroundColor || statusColors.PENDING.backgroundColor,
    text: statusColors[statusKey]?.color || statusColors.PENDING.color,
    label: AssetStatusLabels[status as StatusManagementAction]?.label || status,
  };
};

export const InventoryTableHeaders: ReadonlyArray<ColumnDefinition<InventoryItem>> = [
  {
    name: 'identifier',
    label: 'Identifier',
    width: '20%',
    type: ColumnType.text,
  },
  {
    name: 'bookingCount',
    label: 'No. of bookings',
    width: '15%',
    type: ColumnType.numeric,
    precision: 0,
  },
  // {
  //   name: 'name',
  //   label: 'Product name',
  //   width: '25%',
  //   type: ColumnType.text,
  // },
  {
    name: 'status',
    label: 'Status',
    width: '20%',
    type: ColumnType.custom,
    render: (item: InventoryItem): React.ReactNode => {
      const { background, text, label } = getStatusColors(item.status);
      return (
        <TableStatusText
          backgroundColor={background}
          color={text}
          label={label}
        />
      );
    },
  },
  {
    name: 'assignedMentor',
    label: 'Assigned Mentor',
    type: ColumnType.custom,
    render: (row: InventoryItem): React.ReactNode => {
      return (
        row.assignedMentor &&
        row.assignedMentor?.firstName + ' ' + row.assignedMentor?.lastName
      ) || 'Not Assigned';
    },
  },
  {
    name: 'id',
    label: 'Actions',
    width: '20%',
    type: ColumnType.custom,
    render: actionsRenderer<InventoryItem, InventoryManagementAction>(actionLabels),
  },
];

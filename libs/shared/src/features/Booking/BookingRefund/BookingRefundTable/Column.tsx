import { ADMIN_ENDPOINTS, CURRENCY, statusColors } from '@/constants';
import { ColumnDefinition, ColumnType, TableFilterType } from '@/types';
import { ERefundStatusType, ERefundType, IRefundResp } from '../../types';

import { BookingTabsEnum } from '../../BookingInfo/BookingSummary';
import { GetOptionsFromEnum, getStatusLabel } from 'lib/helper/functional';
import Link from 'next/link';
import { ROLES } from '@/features/authentication/types';
import RefundDetailModal from './RefundDetailModal';
import { RefundManagementAction } from '@/features/Booking/constant/static';
import { TableActionDescriptor } from '@/components/Table/ActionRenderers';
import { TableStatusText } from '@/components/Table/TableStatusText';

export const RefundStatusLabels: {
  [key in RefundManagementAction]: TableActionDescriptor;
} = {
  [RefundManagementAction.CANCELLATION]: {
    label: 'Cancellation',
    color: statusColors.rejected.color,
    backgroundColor: statusColors.rejected.backgroundColor,
  },
  [RefundManagementAction.FAILED]: {
    label: 'Failed',
    color: statusColors.inActive.color,
    backgroundColor: statusColors.inActive.backgroundColor,
  },
  [RefundManagementAction.PENDING]: {
    label: 'Pending',
    color: statusColors.PENDING.color,
    backgroundColor: statusColors.PENDING.backgroundColor,
  },
  [RefundManagementAction.PROCESSED]: {
    label: 'Processed',
    color: statusColors.inProcess.color,
    backgroundColor: statusColors.inProcess.backgroundColor,
  },
  [RefundManagementAction.DISPUTE_RESOLUTION]: {
    label: 'Dispute Resolution',
    color: statusColors.active.color,
    backgroundColor: statusColors.active.backgroundColor,
  },
};

export const RefundTableHeaders = (
  updateRefetch: (bool: boolean) => void,
  role: ROLES,
): ReadonlyArray<ColumnDefinition<IRefundResp>> => [
  {
    name: 'bookingNumber',
    label: 'Booking Number',
    width: '10%',
    filterType: TableFilterType.text,
    type: ColumnType.custom,
    render: (item: IRefundResp): React.ReactNode => {
      return (
        <Link
          href={`${ADMIN_ENDPOINTS.BOOKINGS}/${item?.bookingNumber}?activeTab=${BookingTabsEnum.Refunds}`}
        >
          {item?.bookingNumber}
        </Link>
      );
    },
  },
  {
    name: 'refundNumber',
    label: 'Refund Number',
    width: '10%',
    filterType: TableFilterType.text,
    type: ColumnType.text,
  },
  {
    name: 'createdAt',
    label: 'Created On',
    width: '10%',
    sortable: true,
    type: ColumnType.date,
  },
  {
    name: 'bookingTotal',
    label: 'Booking Total',
    width: '10%',
    type: ColumnType.numeric,
    precision: 2,
    currency: CURRENCY.INR,
  },
  {
    name: 'amountRefunded',
    label: 'Refund Amount',
    width: '10%',
    type: ColumnType.numeric,
    precision: 2,
    currency: CURRENCY.INR,
  },
  {
    name: 'userName',
    label: 'User Name',
    width: '10%',
    type: ColumnType.text,
    filterType: TableFilterType.text,
  },
  {
    name: 'assetName',
    label: 'Asset Name',
    width: '10%',
    type: ColumnType.text,
    filterType: TableFilterType.text,
  },
  {
    name: 'refundType',
    label: 'Refund Type',
    width: '15%',
    type: ColumnType.custom,
    filterType: TableFilterType.select,
    options: GetOptionsFromEnum(ERefundType, 'Select status'),
    render: (item: IRefundResp): React.ReactNode => {
      const statusAction = RefundStatusLabels[item.refundType];
      if (statusAction) {
        return (
          <TableStatusText
            backgroundColor={statusAction.backgroundColor}
            color={statusAction.color}
            label={statusAction.label}
          />
        );
      }
    },
  },
  {
    name: 'status',
    label: 'Status',
    width: '10%',
    type: ColumnType.custom,
    filterType: TableFilterType.select,
    options: GetOptionsFromEnum(ERefundStatusType, 'Select status'),
    render: (item: IRefundResp): React.ReactNode => {
      const statusAction = getStatusLabel(RefundStatusLabels, item.status);
      if (statusAction) {
        return (
          <TableStatusText
            backgroundColor={statusAction.backgroundColor}
            color={statusAction.color}
            label={statusAction.label}
          />
        );
      }
    },
  },
  {
    name: 'id',
    label: 'Actions',
    width: '5%',
    isShowTooltip: false,
    type: ColumnType.custom,
    render: (item: IRefundResp): React.ReactNode => {
      return (
        item && (
          <RefundDetailModal
            refundItem={item}
            updateRefetch={updateRefetch}
            role={role}
          />
        )
      );
    },
  },
];

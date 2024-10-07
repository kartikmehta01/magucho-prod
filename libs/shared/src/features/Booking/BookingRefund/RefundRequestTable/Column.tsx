import { ADMIN_ENDPOINTS, VENDOR_ENDPOINTS } from 'constants/endpoints';
import { AssetTypesFilters, CURRENCY, statusColors } from '@/constants';
import {
  BookingRefundActions,
  BookingStatusRefundOptions,
  RefundRequestHistory,
  RefundRequestStatus,
} from '../../types';
import { ColumnDefinition, ColumnType, TableFilterType } from '@/types';
import {
  TableActionDescriptor,
  actionsRenderer,
} from '@/components/Table/ActionRenderers';

import { BookingTabsEnum } from '../../BookingInfo/BookingSummary';
import Link from 'next/link';
import { TableStatusText } from '@/components/Table/TableStatusText';
import { capitalizeFirstLetter, getStatusLabel } from 'lib/helper/functional';

export const actionLabels: {
  [key in BookingRefundActions]: TableActionDescriptor;
} = {
  [BookingRefundActions.VIEW]: {
    label: 'View Details',
    color: 'black',
    link: VENDOR_ENDPOINTS.BOOKINGS,
    queryKey: 'id',
    idKey: 'bookingNumber',
    activeStepLink: `activeTab=${BookingTabsEnum.DISPUTE_RESOLUTION}`,
    isUrlWithId: true,
  },
  [BookingRefundActions.ISSUE_CLOSED_WITH_REFUND]: {
    label: 'Close With Refund',
    color: 'black',
  },
  [BookingRefundActions.ISSUE_CLOSED]: {
    label: 'Close',
    color: 'black',
  },
  [BookingRefundActions.NONE]: {
    label: 'NONE',
    color: 'black',
  },
  [BookingRefundActions.DISPUTE_CLOSED]: {
    label: 'NONE',
    color: 'black',
  },
  [BookingRefundActions.DISPUTE_CLOSED_WITH_REFUND]: {
    label: 'NONE',
    color: 'black',
  },
};

export const RefundRequestStatusLabels: {
  [key in RefundRequestStatus]: TableActionDescriptor;
} = {
  [RefundRequestStatus.DISPUTE_CLOSED_WITH_REFUND]: {
    label: 'DISPUTE CLOSED WITH REFUND',
    color: statusColors.approved.color,
    backgroundColor: statusColors.approved.backgroundColor,
  },
  [RefundRequestStatus.ISSUE_CLOSED]: {
    label: 'ISSUE CLOSED',
    color: statusColors.inActive.color,
    backgroundColor: statusColors.inActive.backgroundColor,
  },
  [RefundRequestStatus.DISPUTE_RAISED]: {
    label: 'DISPUTE RAISED',
    color: statusColors.disputed.color,
    backgroundColor: statusColors.disputed.backgroundColor,
  },
  [RefundRequestStatus.ISSUE_RAISED]: {
    label: 'ISSUE RAISED',
    color: statusColors.newRequest.color,
    backgroundColor: statusColors.newRequest.backgroundColor,
  },
  [RefundRequestStatus.ISSUE_CLOSED_WITH_REFUND]: {
    label: 'ISSUE CLOSED WITH REFUND',
    color: statusColors.submitted.color,
    backgroundColor: statusColors.submitted.backgroundColor,
  },
  [RefundRequestStatus.DISPUTE_CLOSED]: {
    label: 'DISPUTE CLOSED',
    color: statusColors.closed.color,
    backgroundColor: statusColors.closed.backgroundColor,
  },
  [RefundRequestStatus.ISSUE_CLOSED_AWAITING_REFUND]: {
    label: 'ISSUE CLOSED AWAITING REFUND',
    color: statusColors.submitted.color,
    backgroundColor: statusColors.submitted.backgroundColor,
  },
  [RefundRequestStatus.DISPUTE_CLOSED_AWAITING_REFUND]: {
    label: 'DISPUTE CLOSED AWAITING REFUND',
    color: statusColors.submitted.color,
    backgroundColor: statusColors.submitted.backgroundColor,
  },
};

export const RefundRequestTableHeaders: ReadonlyArray<
  ColumnDefinition<RefundRequestHistory>
> = [
  {
    name: 'bookingNumber',
    label: 'Booking Number',
    width: '11%',
    type: ColumnType.custom,
    filterType: TableFilterType.text,
    render: (item: RefundRequestHistory): React.ReactNode => {
      return (
        <Link
          href={`${ADMIN_ENDPOINTS.BOOKINGS}/${item?.bookingNumber}?activeTab=${BookingTabsEnum.DISPUTE_RESOLUTION}`}
        >
          {item?.bookingNumber}
        </Link>
      );
    },
  },
  {
    name: 'requestNumber',
    label: 'Request Number',
    width: '11%',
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
    name: 'assetType',
    label: 'Asset Type',
    width: '10%',
    type: ColumnType.custom,
    filterType: TableFilterType.select,
    options: AssetTypesFilters,
    render: (item: RefundRequestHistory) => {
      return <>{capitalizeFirstLetter(item.assetType) ?? '-'}</>;
    },
  },
  {
    name: 'bookingAmount',
    label: 'Booking Amount',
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
    name: 'status',
    label: 'Status',
    width: '18%',
    type: ColumnType.custom,
    filterType: TableFilterType.select,
    disabledOption: 'NONE',
    options: BookingStatusRefundOptions,
    render: (item: RefundRequestHistory): React.ReactNode => {
      const statusAction = getStatusLabel(
        RefundRequestStatusLabels,
        item.status,
      );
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
    name: 'createdAt',
    label: 'Created On',
    width: '10%',
    sortable: true,
    type: ColumnType.date,
    isTime: true,
  },
  {
    name: 'id',
    label: 'Actions',
    width: '5%',
    isShowTooltip: false,
    type: ColumnType.custom,
    render: actionsRenderer<RefundRequestHistory, BookingRefundActions>(
      actionLabels,
    ),
  },
];

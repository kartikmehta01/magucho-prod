import { ADMIN_ENDPOINTS, VENDOR_ENDPOINTS } from 'constants/endpoints';
import { AssetTypesFilters, CURRENCY } from 'constants/static';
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
import { capitalizeFirstLetter, getStatusLabel } from 'lib/helper/functional';

import { BookingTabsEnum } from '../../BookingInfo/BookingSummary';
import Link from 'next/link';
import { RefundRequestStatusLabels } from './Column';
import { TableStatusText } from '@/components/Table/TableStatusText';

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
  [BookingRefundActions.DISPUTE_CLOSED_WITH_REFUND]: {
    label: 'Close With Refund',
    color: 'black',
  },
  [BookingRefundActions.DISPUTE_CLOSED]: {
    label: 'Close',
    color: 'black',
  },
  [BookingRefundActions.ISSUE_CLOSED]: {
    label: 'NONE',
    color: 'black',
  },
  [BookingRefundActions.ISSUE_CLOSED_WITH_REFUND]: {
    label: 'NONE',
    color: 'black',
  },
  [BookingRefundActions.NONE]: {
    label: 'NONE',
    color: 'black',
  },
};
export const BookingRefundTableHeadersAdmin: ReadonlyArray<
  ColumnDefinition<RefundRequestHistory>
> = [
  {
    name: 'bookingNumber',
    label: 'Booking Number',
    width: '10%',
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
    name: 'assetType',
    label: 'Asset Type',
    width: '10%',
    type: ColumnType.custom,
    filterType: TableFilterType.select,
    options: AssetTypesFilters,
    render: (item: RefundRequestHistory) => {
      return <>{capitalizeFirstLetter(item?.assetType) ?? '-'}</>;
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
    width: '20%',
    sortable: true,
    isPrefix: false,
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
    width: '15%',
    sortable: true,
    type: ColumnType.date,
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

import { ColumnDefinition, ColumnType, TableFilterType } from '@/types';
import {
  PaymentTypeOptions,
  PayoutStatusLabels,
  PayoutStatusOptions,
} from '../constant/static';
import { PayoutInfoItem, PayoutsManagementActions } from '../../types';

import { ADMIN_ENDPOINTS } from 'constants/endpoints';
import { CURRENCY } from 'constants/static';
import ImageWithPlaceholder from '@/elements/ImageWithPlaceholder';
import Link from 'next/link';
import { TableActionDescriptor } from '@/components/Table/ActionRenderers';
import { TableStatusText } from '@/components/Table/TableStatusText';
import { VIEW } from '@/assets/images';
import { getStatusLabel } from 'lib/helper/functional';

export const actionLabels: {
  [key in PayoutsManagementActions]: TableActionDescriptor;
} = {
  [PayoutsManagementActions.NONE]: {
    label: 'NONE',
    color: 'black',
    isDisabled: true,
  },
  [PayoutsManagementActions.VIEW]: {
    label: 'View Details',
    color: 'black',
  },
};

export const RefundDataTableHeaders: ReadonlyArray<
  ColumnDefinition<PayoutInfoItem>
> = [
  {
    name: 'payoutNumber',
    label: 'Payout Number',
    width: '10%',
    sortable: true,
    type: ColumnType.text,
    filterType: TableFilterType.text,
  },
  {
    name: 'companyName',
    label: 'Company Name',
    width: '15%',
    type: ColumnType.text,
    filterType: TableFilterType.text,
  },
  {
    name: 'accountNumber',
    label: 'Account Number',
    width: '10%',
    type: ColumnType.text,
    filterType: TableFilterType.text,
  },
  {
    name: 'updatedAt',
    label: 'Last Updated',
    width: '10%',
    type: ColumnType.date,
    isTime: false,
    sortable: true,
  },
  {
    name: 'paymentMode',
    label: 'Payment Mode',
    width: '10%',
    type: ColumnType.custom,
    filterType: TableFilterType.select,
    options: PaymentTypeOptions,
    render: (paymentOption: PayoutInfoItem) => {
      return (
        <span>
          {PaymentTypeOptions.find(
            (item) => item.value === paymentOption.paymentMode,
          )?.label ??
            paymentOption.paymentMode ??
            '-'}
        </span>
      );
    },
  },
  {
    name: 'paymentRemarks',
    label: 'Payment Remarks',
    width: '20%',
    type: ColumnType.custom,
    filterType: TableFilterType.text,
    render: (item: PayoutInfoItem) => {
      return (
        <span>
          {item.paymentRemarks && item.paymentRemarks?.length > 30
            ? item.paymentRemarks?.substring(0, 30) + '...'
            : item.paymentRemarks ?? '-'}
        </span>
      );
    },
  },
  {
    name: 'totalAmount',
    label: 'Total Amount',
    width: '10%',
    type: ColumnType.numeric,
    precision: 2,
    sortable: true,
    currency: CURRENCY.INR,
  },
  {
    name: 'status',
    label: 'Status',
    width: '10%',
    filterType: TableFilterType.select,
    options: PayoutStatusOptions,
    type: ColumnType.custom,
    render: (item: PayoutInfoItem) => {
      const statusAction = getStatusLabel(PayoutStatusLabels, item.status);
      if (statusAction) {
        return (
          <TableStatusText
            backgroundColor={statusAction.backgroundColor}
            color={statusAction.color}
            label={item.status}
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
    render: (item: PayoutInfoItem) => {
      return (
        <Link href={`${ADMIN_ENDPOINTS.TRANSACTIONS.PAYOUT}/${item.id}`}>
          <ImageWithPlaceholder
            src={VIEW}
            alt="View"
            width={24}
            height={24}
            className="action-btn"
          />
        </Link>
      );
    },
  },
];

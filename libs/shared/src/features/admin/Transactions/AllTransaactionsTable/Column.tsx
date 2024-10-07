import { ColumnDefinition, ColumnType, TableFilterType } from '@/types';

import { TransactionViewItem } from '@/features/admin/types';
import { CURRENCY } from 'constants/static';
import TransactionDueModal from './DueModal';
import { TransactionsTypeOptions } from '../constant/static';
import { USER_TABLE_FILTER_OPTIONS } from '../../constant/static';

export const OrderDataTableHeaders: ReadonlyArray<
  ColumnDefinition<TransactionViewItem>
> = [
  {
    name: 'bookingNumber',
    label: 'Booking Number',
    width: '10%',
    type: ColumnType.text,
    filterType: TableFilterType.text,
  },
  {
    name: 'createdAt',
    label: 'Done On',
    width: '10%',
    type: ColumnType.date,
  },
  {
    name: 'description',
    label: 'Description',
    width: '15%',
    filterType: TableFilterType.text,
    type: ColumnType.text,
  },
  {
    name: 'userFullName',
    label: 'User Name',
    width: '12%',
    type: ColumnType.custom,
    filterType: TableFilterType.text,
    render: (item: TransactionViewItem) => {
      return <>{item?.userFullName}</>;
    },
  },
  {
    name: 'transactionType',
    label: 'Transaction Type',
    width: '10%',
    type: ColumnType.text,
    filterType: TableFilterType.select,
    options: TransactionsTypeOptions,
  },
  {
    name: 'total',
    label: 'Total',
    width: '10%',
    type: ColumnType.numeric,
    precision: 2,
    currency: CURRENCY.INR,
    sortable: true,
  },
  {
    name: 'grossTotal',
    label: 'Gross',
    width: '10%',
    type: ColumnType.numeric,
    precision: 2,
    currency: CURRENCY.INR,
    sortable: true,
  },
  {
    name: 'isSettled',
    label: 'Is Settled',
    width: '8%',
    type: ColumnType.custom,
    filterType: TableFilterType.select,
    options: USER_TABLE_FILTER_OPTIONS.IS_SETTLED,
    render: (item: TransactionViewItem): React.ReactNode => {
      return item?.isSettled ? <span>Yes</span> : <span>No</span>;
    },
  },
  {
    name: 'availableOn',
    label: 'Payout After',
    width: '10%',
    type: ColumnType.date,
    sortable: true,
    isTime: false,
  },
  {
    name: 'id',
    label: 'Actions',
    width: '5%',
    isShowTooltip: false,
    type: ColumnType.custom,
    render: (item: TransactionViewItem) => {
      return (
        <TransactionDueModal
          platformDue={item?.platformDue}
          vendorDue={item?.vendorDue}
          transactionType={item?.transactionType}
          total={item?.total}
        />
      );
    },
  },
];

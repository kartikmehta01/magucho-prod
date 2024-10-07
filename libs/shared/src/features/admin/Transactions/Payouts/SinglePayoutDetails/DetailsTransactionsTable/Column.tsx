import { ColumnDefinition, ColumnType } from '@/types';

import { CURRENCY } from 'constants/static';
import TransactionDueModal from '../../../AllTransaactionsTable/DueModal';
import { TransactionViewItem } from '@/features/admin/types';

export const TransactionDetailsTableHeaders: ReadonlyArray<
  ColumnDefinition<TransactionViewItem>
> = [
  {
    name: 'bookingNumber',
    label: 'Booking Number',
    width: '15%',
    type: ColumnType.text,
  },
  {
    name: 'transactionType',
    label: 'Type',
    width: '10%',
    type: ColumnType.text,
  },
  {
    name: 'description',
    label: 'Description',
    width: '20%',
    type: ColumnType.text,
  },
  {
    name: 'subTotal',
    label: 'Sub Total',
    width: '10%',
    type: ColumnType.numeric,
    precision: 2,
    currency: CURRENCY.INR,
  },
  {
    name: 'vendorTaxCollection',
    label: 'Tax Collected',
    width: '10%',
    type: ColumnType.numeric,
    precision: 2,
    currency: CURRENCY.INR,
  },
  {
    name: 'deductionsBeforeTds',
    label: 'Deductions',
    width: '10%',
    precision: 2,
    type: ColumnType.numeric,
    currency: CURRENCY.INR,
  },
  {
    name: 'dueAmount',
    label: 'Vendor Due',
    width: '10%',
    precision: 2,
    type: ColumnType.numeric,
    currency: CURRENCY.INR,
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

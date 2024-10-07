import { ColumnDefinition, ColumnType } from '@/types';

import { CURRENCY } from 'constants/static';
import { ITransactionDue } from '@/features/admin/types';
import { rateToPercentage } from 'lib/helper/functional';

export const TransactionDueHeaders: ReadonlyArray<
  ColumnDefinition<ITransactionDue>
> = [
  {
    name: 'description',
    label: 'Description',
    width: '65%',
    type: ColumnType.text,
  },
  {
    name: 'rate',
    label: 'Percentage',
    width: '15%',
    type: ColumnType.custom,
    render: (item: ITransactionDue) => {
      return (
        <>{typeof item.rate === 'number' ? rateToPercentage(item.rate) : '-'}</>
      );
    },
  },
  {
    name: 'amount',
    label: 'Amount',
    width: '20%',
    type: ColumnType.numeric,
    precision: 2,
    currency: CURRENCY.INR,
  },
];

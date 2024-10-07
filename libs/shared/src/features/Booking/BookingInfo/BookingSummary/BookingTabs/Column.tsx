import { ColumnDefinition, ColumnType } from '@/types';
import { BookedAssetPriceOption } from '../../../types';
import { CURRENCY } from 'constants/static';

export const OptionsTableHeaders: ReadonlyArray<
  ColumnDefinition<BookedAssetPriceOption>
> = [
  {
    name: 'name',
    label: 'Option Type',
    width: '15%',
    type: ColumnType.text,
  },
  {
    name: 'price',
    label: 'Price',
    width: '10%',
    type: ColumnType.numeric,
    precision: 0,
    currency: CURRENCY.INR,
  },
  {
    name: 'quantity',
    label: 'Quantity',
    width: '10%',
    type: ColumnType.numeric,
    precision: 0,
  },
  {
    name: 'price',
    label: 'Total',
    width: '10%',
    type: ColumnType.custom,
    render: (item: BookedAssetPriceOption) => {
      return <>{Number(item.price) * Number(item.quantity)}</>;
    },
  },
];

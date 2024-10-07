import { ColumnDefinition, ColumnType } from '@/types';

import { ConciergeHistoryItem } from '@/features/admin/types';

export const ConciergeHistoryTableHeaders: ReadonlyArray<
  ColumnDefinition<ConciergeHistoryItem>
> = [
  {
    name: 'createdAt',
    label: 'Created At',
    width: '30%',
    type: ColumnType.date,
    isTime: true,
  },
  {
    name: 'remarks',
    label: 'Remarks',
    width: '30%',
    type: ColumnType.text,
  },
  {
    name: 'status',
    label: 'Status',
    width: '30%',
    type: ColumnType.text,
  },
];

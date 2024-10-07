import { ColumnDefinition, ColumnType } from '@/types';
import { WaitlistResp } from '../../../../types';

export const WaitlistTableHeaders = (): ReadonlyArray<
  ColumnDefinition<WaitlistResp>
> => [
  {
    name: 'userName',
    label: 'User Name',
    width: '30%',
    type: ColumnType.text,
  },
  {
    name: 'email',
    label: 'Email',
    width: '40%',
    type: ColumnType.text,
  },
  {
    name: 'createdAt',
    label: 'Waitlisted Since',
    width: '30%',
    type: ColumnType.date,
    isTime: true,
  },
];

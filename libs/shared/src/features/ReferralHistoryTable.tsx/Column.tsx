import { ColumnDefinition, ColumnType } from '@/types';
import { ReferralHistoryItem } from '../referral/types';
import FullNameRenderer from './FullNameRenderer';

export const ReferralHistoryHeader: ReadonlyArray<
  ColumnDefinition<ReferralHistoryItem>
> = [
  {
    name: 'action',
    label: 'Action',
    width: '15%',
    type: ColumnType.text,
  },
  {
    name: 'fullName',
    label: 'Action By',
    width: '15%',
    type: ColumnType.custom,
    render: (item: ReferralHistoryItem): React.ReactNode => (
      <>
        <FullNameRenderer text={item?.fullName} hoverTitle={item?.email} />
      </>
    ),
  },
  {
    name: 'requestStatus',
    label: 'Status',
    width: '15%',
    type: ColumnType.text,
  },
  {
    name: 'createdAt',
    label: 'Created On',
    width: '25%',
    isTime: true,
    type: ColumnType.date,
  },
];

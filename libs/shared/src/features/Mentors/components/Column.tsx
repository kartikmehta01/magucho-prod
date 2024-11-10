import { ColumnDefinition, ColumnType, TableFilterType } from '@/types';
import { ADMIN_ENDPOINTS } from '@/constants';
import Link from 'next/link';
import { IMentorResp } from '../types/index';
import { MentorActionMenu } from './MentorActionMenu';

export const MentorTableHeaders: ReadonlyArray<ColumnDefinition<IMentorResp>> = [
  {
    name: 'name',
    label: 'Name',
    width: '25%',
    type: ColumnType.custom,
    render: (item: IMentorResp): React.ReactNode => {
      return (
        <Link href={`${ADMIN_ENDPOINTS.MENTORS}/${item.id}`}>
          {item.name}
        </Link>
      );
    },
  },
  {
    name: 'phoneNumber',
    label: 'Phone Number',
    width: '20%',
    filterType: TableFilterType.text,
    type: ColumnType.text,
  },
  {
    name: 'bookingsCount',
    label: 'Bookings Count',
    width: '30%',
    type: ColumnType.numeric,
    precision: 0,
  },
  {
    name: 'id',
    label: 'Actions',
    width: '10%',
    type: ColumnType.custom,
    render: (item: IMentorResp): React.ReactNode => {
      return <MentorActionMenu mentor={item} onEdit={() => {}} />;
    },
  },
];

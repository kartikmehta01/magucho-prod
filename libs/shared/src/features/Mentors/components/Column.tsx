import { ColumnDefinition, ColumnType, TableFilterType } from '@/types';
import { ADMIN_ENDPOINTS } from '@/constants';
import Link from 'next/link';
import { MentorResp } from '../types/index';
import { MentorActionMenu } from './MentorActionMenu';

export const MentorTableHeaders: ReadonlyArray<ColumnDefinition<MentorResp>> = [
  {
    name: 'fullName',
    label: 'Name',
    width: '25%',
    type: ColumnType.custom,
    render: (item: MentorResp): React.ReactNode => {
      return (
        <Link href={`${ADMIN_ENDPOINTS.MENTORS}/${item.id}`}>
          {item.fullName}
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
    type: ColumnType.custom,
    render: (item: MentorResp): React.ReactNode => {
      return item.bookingsCount ? item.bookingsCount : 0;
    },
  },
  {
    name: 'id',
    label: 'Actions',
    width: '15%',
    type: ColumnType.custom,
    render: (item: MentorResp): React.ReactNode => {
      return <MentorActionMenu mentor={item} onEdit={() => {}} />;
    },
  },
];

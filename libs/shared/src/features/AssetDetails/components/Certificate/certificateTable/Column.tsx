import { UserCertificateItemResponse } from '@/features/AssetDetails/types';
import { ColumnDefinition, ColumnType } from '@/types';
import CertificateRenderer from './CertificateRenderer';
import { generateLabel } from '@/features/Booking/constant/static';

export const CertificateTableHeader: ReadonlyArray<
  ColumnDefinition<UserCertificateItemResponse>
> = [
  {
    name: 'bookingNumber',
    label: 'Booking Number',
    width: '20%',
    type: ColumnType.text,
  },
  {
    name: 'fullName',
    label: 'User Name',
    width: '20%',
    type: ColumnType.text,
  },
  {
    name: 'createdAt',
    label: 'Date of Creation',
    width: '20%',
    type: ColumnType.custom,
    render: (item: UserCertificateItemResponse): React.ReactNode => {
      return (
        <>{item.createdAt ? generateLabel(item.createdAt.toString()) : '-'}</>
      );
    },
  },

  {
    name: 'id',
    label: 'Actions',
    width: '10%',
    isShowTooltip: false,
    type: ColumnType.custom,
    render: (item: UserCertificateItemResponse): React.ReactNode => (
      <CertificateRenderer userName={item?.fullName} id={item?.id} />
    ),
  },
];

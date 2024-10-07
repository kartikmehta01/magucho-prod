import {
  AssetTypeOptions,
  BookedAssetResp,
  BookingStatusOptions,
} from '../types';
import { ColumnDefinition, ColumnType, TableFilterType } from '@/types';
import { capitalizeFirstLetter, getStatusLabel } from 'lib/helper/functional';
import { generateLabel, statusLabels } from '../constant/static';

import { ADMIN_ENDPOINTS } from 'constants/endpoints';
import ImageWithPlaceholder from '@/elements/ImageWithPlaceholder';
import Link from 'next/link';
import { TableStatusText } from '@/components/Table/TableStatusText';
import { USER_TABLE_FILTER_OPTIONS } from '@/features/admin/constant/static';
import UserRequestModal from '@/features/referral/components/modals/UserRequestModal';
import { VIEW } from '@/assets/images';

export const BookingTableHeadersAdmin: ReadonlyArray<
  ColumnDefinition<BookedAssetResp>
> = [
  {
    name: 'assetImage',
    label: '',
    width: '7%',
    type: ColumnType.custom,
    isShowTooltip: false,
    render: (item: BookedAssetResp) => {
      return (
        <ImageWithPlaceholder
          className="product-image"
          alt={item?.bookingNumber}
          src={item?.assetImage}
          height={100}
          width={100}
        />
      );
    },
  },
  {
    name: 'bookingNumber',
    label: 'Booking Number',
    width: '10%',
    type: ColumnType.custom,
    filterType: TableFilterType.text,
    render: (item: BookedAssetResp): React.ReactNode => {
      return (
        <Link href={`${ADMIN_ENDPOINTS.BOOKINGS}/${item?.bookingNumber}`}>
          {item?.bookingNumber}
        </Link>
      );
    },
  },
  {
    name: 'bookingDate',
    label: 'Booking Date',
    width: '8%',
    type: ColumnType.date,
    sortable: true,
  },
  {
    name: 'assetName',
    label: 'Asset Name',
    width: '10%',
    type: ColumnType.text,
    sortable: true,
    filterType: TableFilterType.text,
  },
  {
    name: 'assetType',
    label: 'Asset Type',
    width: '10%',
    type: ColumnType.custom,
    render: (item: BookedAssetResp) => {
      return <>{capitalizeFirstLetter(item?.assetType)}</>;
    },
    filterType: TableFilterType.select,
    options: AssetTypeOptions,
  },
  {
    name: 'fullName',
    label: 'User Name',
    width: '10%',
    type: ColumnType.custom,
    sortable: true,
    filterType: TableFilterType.text,
    render: (item: BookedAssetResp): React.ReactNode => {
      return (
        <UserRequestModal
          isReferralRequest={false}
          item={item}
          setTableRefetch={() => ''}
        />
      );
    },
  },
  {
    name: 'isGstRegisteredVendor',
    label: 'Vendor GST',
    width: '7%',
    type: ColumnType.custom,
    filterType: TableFilterType.select,
    options: USER_TABLE_FILTER_OPTIONS.IS_GST_VERIFIED,
    render: (item: BookedAssetResp): React.ReactNode => {
      return item?.isGstRegisteredVendor ? (
        <span>Available</span>
      ) : (
        <span>Not Available</span>
      );
    },
  },
  {
    name: 'companyName',
    label: 'Company Name',
    width: '10%',
    sortable: true,
    filterType: TableFilterType.text,
    type: ColumnType.text,
  },
  {
    name: 'status',
    label: 'Status',
    width: '10%',
    type: ColumnType.custom,
    filterType: TableFilterType.select,
    options: BookingStatusOptions,
    render: (item: BookedAssetResp): React.ReactNode => {
      const statusAction = getStatusLabel(statusLabels, item.status);
      if (statusAction) {
        return (
          <TableStatusText
            backgroundColor={statusAction.backgroundColor}
            color={statusAction.color}
            label={statusAction.label}
          />
        );
      }
    },
  },
  {
    name: 'schedule',
    label: 'Scheduled From - to',
    width: '13%',
    type: ColumnType.custom,
    isShowTooltip: false,
    render: (item: BookedAssetResp) => {
      return (
        <>{generateLabel(item?.schedule?.startDate, item?.schedule?.endDate)}</>
      );
    },
  },
  {
    name: 'bookingNumber',
    label: 'Actions',
    width: '5%',
    type: ColumnType.custom,
    isShowTooltip: false,
    render: (item: BookedAssetResp) => {
      return (
        <Link href={`${ADMIN_ENDPOINTS.BOOKINGS}/${item?.bookingNumber}`}>
          <ImageWithPlaceholder
            src={VIEW}
            alt="View"
            width={24}
            height={24}
            className="action-btn"
          />
        </Link>
      );
    },
  },
];

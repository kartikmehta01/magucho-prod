import { ADMIN_ENDPOINTS, VENDOR_ENDPOINTS } from 'constants/endpoints';
import {
  AssetTypeOptions,
  BookedAssetResp,
  BookingActions,
  BookingStatus,
  BookingStatusOptions,
} from '../types';
import { ColumnDefinition, ColumnType, TableFilterType } from '@/types';
import {
  TableActionDescriptor,
  actionsRenderer,
} from '@/components/Table/ActionRenderers';
import { capitalizeFirstLetter, getStatusLabel } from 'lib/helper/functional';
import { generateLabel, statusLabels } from '../constant/static';

import ImageWithPlaceholder from '@/elements/ImageWithPlaceholder';
import Link from 'next/link';
import { TableStatusText } from '@/components/Table/TableStatusText';
import UserRequestModal from '@/features/referral/components/modals/UserRequestModal';
import { MentorModal } from './Modals/MentorModal';

export const actionLabels: {
  [key in BookingActions]: TableActionDescriptor;
} = {
  [BookingActions.MODIFY_BOOKING]: {
    label: 'Modify Booking',
    color: 'black',
  },
  [BookingActions.VIEW_DETAILS]: {
    label: 'View Details',
    color: 'black',
    isParamLink: true,
    idKey: 'bookingNumber',
    link: VENDOR_ENDPOINTS.BOOKINGS,
  },
  [BookingActions.COMPLETED]: {
    label: 'Mark as Complete',
    color: 'black',
  },
  [BookingActions.STARTED]: {
    label: 'Mark as Started',
    color: 'black',
  },
  [BookingActions.CANCELLED]: {
    label: 'Cancel Booking',
    color: 'black',
  },
  [BookingActions.GENERATE_CERTIFICATE]: {
    label: 'Generate Certificate',
    color: 'black',
  },
  [BookingActions.MARK_AS_COMPLETED]: {
    label: 'Mark as Completed',
    color: 'black',
  },
  [BookingActions.ASSIGN_MENTOR]: {
    label: 'Assign Mentor',
    color: 'black',
  },
  [BookingActions.UPDATE_INVENTORY]: {
    label: 'Update Inventory',
    color: 'black',
  },
  [BookingActions.MARK_AS_NOT_COMPLETED]: {
    label: 'Not Completed',
    color: 'black',
  },
  [BookingActions.NONE]: {
    label: 'NONE',
    color: 'black',
  },
};

export const BookingTableHeaders: ReadonlyArray<
  ColumnDefinition<BookedAssetResp>
> = [
    {
      name: 'assetImage',
      label: '',
      width: '120px',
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
      label: 'Vendor Name',
      name: 'vendorName',
      sortable: false,
      width: '150px',
      filterType: TableFilterType.text,
      type: ColumnType.custom,
      render: (item: BookedAssetResp) => {
        return <>{(item?.vendorName ?? "--") + (item?.vendorEmail ? " (" + item?.vendorEmail + ")" : "")}</>;
      },
    },
    {
      label: 'Booked Product ID',
      name: 'inventoryIdentifier',
      sortable: false,
      width: '150px',
      filterType: TableFilterType.text,
      type: ColumnType.text,
    },
    {
      name: 'bookingNumber',
      label: 'Booking Number',
      width: '150px',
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
      width: '150px',
      type: ColumnType.date,
      isTime: true,
      sortable: true,
    },
    {
      name: 'assetName',
      label: 'Asset Name',
      width: '150px',
      type: ColumnType.text,
      sortable: true,
      filterType: TableFilterType.text,
    },
    // {
    //   name: 'assetType',
    //   label: 'Asset Type',
    //   width: '10%',
    //   type: ColumnType.custom,
    //   render: (item: BookedAssetResp) => {
    //     return <>{capitalizeFirstLetter(item?.assetType)}</>;
    //   },
    //   filterType: TableFilterType.select,
    //   options: AssetTypeOptions,
    // },
    {
      name: 'fullName',
      label: 'User Name',
      width: '150px',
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
      name: 'phoneNumber',
      label: 'Phone Number',
      width: '150px',
      type: ColumnType.text,
      isShowTooltip: false,
      sortable: true,
      filterType: TableFilterType.text,
    },
    {
      name: 'status',
      label: 'Status',
      width: '150px',
      filterType: TableFilterType.select,
      options: BookingStatusOptions,
      type: ColumnType.custom,
      render: (item: BookedAssetResp): React.ReactNode => {
        const statusAction = getStatusLabel(statusLabels, item.status);
        if (statusAction) {
          return (
            <div>
              <TableStatusText
                backgroundColor={statusAction.backgroundColor}
                color={statusAction.color}
                label={statusAction.label}
              />
              <div style={{ fontSize: '12px', color: '#808080' }}>{item.failureReason}</div>
            </div>
          );
        }
      },
    },
    {
      name: 'mentorName',
      label: 'Mentor Name',
      width: '150px',
      type: ColumnType.custom,
      sortable: true,
      filterType: TableFilterType.text,
      render: (item: BookedAssetResp) => {
        return <MentorModal item={item} />;
      },
    },
    {
      name: 'schedule',
      label: 'Scheduled From ',
      width: '150px',
      isShowTooltip: false,
      type: ColumnType.custom,
      sortable: true,
      render: (item: BookedAssetResp) => {
        return (
          <>{generateLabel(item?.schedule?.startDate) + ' - ' + item.pickupTime || item?.schedule?.startTime}</>
        );
      },
    },
    // {
    //   name: 'scheduleTo',
    //   label: 'Scheduled To',
    //   width: '150px',
    //   isShowTooltip: false,
    //   type: ColumnType.custom,
    //   render: (item: BookedAssetResp) => {
    //     return (
    //       <>{generateLabel(item?.schedule?.endDate) + ' - ' + item?.schedule?.endTime}</>
    //     );
    //   },
    // },
    {
      name: 'id',
      label: 'Actions',
      width: '120px',
      isShowTooltip: false,
      type: ColumnType.custom,
      render: actionsRenderer<BookedAssetResp, BookingActions>(actionLabels),
    },
  ];

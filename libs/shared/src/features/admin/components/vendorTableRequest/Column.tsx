import {
  ColumnDefinition,
  ColumnType,
  TableFilterType,
  transformType,
} from '@/types';
import {
  RequestListingItem,
  RequestManagementAction,
  RequestManagementStatus,
  VendorStatusBaseActions,
} from '../../types';
import {
  TableActionDescriptor,
  actionsRenderer,
} from '@/components/Table/ActionRenderers';

import { ADMIN_ENDPOINTS } from '../../../../constants/endpoints';
import { GetOptionsFromEnum } from 'lib/helper/functional';
import { OptionsProps } from '@/elements/Select';
import { TYPE_OF_ORGANISATION } from 'constants/dummyData';
import { TableStatusText } from '@/components/Table/TableStatusText';
import { generateLabel } from '@/features/Booking/constant/static';
import { statusColors } from '@/constants';
import { TypeOfOgranisation } from '@/features/VendorCreation/types';

// Assuming you have defined the columns like this:-
export const actionLabels: {
  [key in RequestManagementAction]: TableActionDescriptor;
} = {
  [RequestManagementAction.VIEW_FORM]: {
    label: 'View Form',
    color: 'black',
    paramkey: 'requestId',
    link: ADMIN_ENDPOINTS.VENDOR_REGISTRATION.INPROCESS,
  },
  [RequestManagementAction.VIEW_DETAILS]: {
    label: 'View Details',
    color: 'black',
    paramkey: 'requestId',
    isSearchParam: true,
    isId: true,
    link: ADMIN_ENDPOINTS.VENDOR_MANAGEMENT.INFO,
  },
  [RequestManagementAction.PROCESS_REQUEST]: {
    label: 'Process Request',
    color: 'black',
    paramkey: 'requestId',
    link: ADMIN_ENDPOINTS.VENDOR_REGISTRATION.INPROCESS,
  },
  [RequestManagementAction.SEND_INVITE]: {
    label: 'Send Invite',
    color: 'black',
  },
  [RequestManagementAction.RESEND_INVITE]: {
    label: 'Resend Invite',
    color: 'black',
  },
  [RequestManagementAction.DENY_REQUEST]: {
    label: 'Deny Request',
    color: 'black',
    backgroundColor: 'red',
  },
  [RequestManagementAction.APPROVE_REQUEST]: {
    label: 'Approve Request',
    color: 'black',
    backgroundColor: 'red',
  },
  [RequestManagementAction.NONE]: {
    label: 'NONE',
    color: 'black',
  },
};

export const statusLabels: {
  [key in RequestManagementStatus]: TableActionDescriptor;
} = {
  [RequestManagementStatus.NEW]: {
    label: 'New Request',
    color: statusColors.newRequest.color, // Black text
    backgroundColor: statusColors.newRequest.backgroundColor, // black background
  },
  [RequestManagementStatus.IN_PROCESS]: {
    label: 'In Progress',
    color: statusColors.inProcess.color, // White text
    backgroundColor: statusColors.inProcess.backgroundColor, // Dark Orange background
    paramkey: 'vendorId',
    link: ADMIN_ENDPOINTS.VENDOR_REGISTRATION.INPROCESS,
  },
  [RequestManagementStatus.INVITE_READY]: {
    label: 'Invite Ready',
    color: statusColors.inviteReady.color, // White text
    backgroundColor: statusColors.inviteReady.backgroundColor, // Cornflower Blue background
  },
  [RequestManagementStatus.INVITED]: {
    label: 'Invite Sent',
    color: statusColors.invited.color, // White text
    backgroundColor: statusColors.invited.backgroundColor, // Steel Blue background
  },
  [RequestManagementStatus.SUBMITTED]: {
    label: 'Profile Submitted',
    color: statusColors.submitted.color, // White text
    backgroundColor: statusColors.submitted.backgroundColor, // Lime Green background
  },
  [RequestManagementStatus.REJECTED]: {
    label: 'Rejected',
    color: statusColors.rejected.color, // White text
    backgroundColor: statusColors.rejected.backgroundColor, // Tomato Red background
  },
  [RequestManagementStatus.APPROVED]: {
    label: 'Onboarded',
    color: statusColors.approved.color, // White text
    backgroundColor: statusColors.approved.backgroundColor, // Green background
  },
  [RequestManagementStatus.INVITE_ACCEPTED]: {
    label: 'Invite Accepted',
    color: statusColors.INVITE_ACCEPTED.color, // White text
    backgroundColor: statusColors.INVITE_ACCEPTED.backgroundColor, // Green background
  },
};

export function getVendorRequestTableHeaders(
  businessIndustryOptions: OptionsProps[],
): ReadonlyArray<ColumnDefinition<RequestListingItem>> {
  const VendorRequestTableHeaders: ReadonlyArray<
    ColumnDefinition<RequestListingItem>
  > = [
    {
      name: 'name',
      label: 'Name',
      width: '15%',
      type: ColumnType.text,
      transform: transformType.BOLD,
      sortable: true,
      filterType: TableFilterType.text,
    },
    {
      name: 'email',
      label: 'Organization Email',
      width: '20%',
      type: ColumnType.text,
      transform: transformType.BOLD,
      sortable: true,
      filterType: TableFilterType.text,
    },
    {
      name: 'contactNumber',
      label: 'Phone Number',
      width: '13%',
      type: ColumnType.custom,
      sortable: true,
      filterType: TableFilterType.text,
      render: (item: RequestListingItem): React.ReactNode => {
        return (
          <>
            {item.countryCode ?? '-'}-{item.contactNumber ?? '-'}
          </>
        );
      },
    },
    {
      name: 'organizationType',
      label: 'Organization Type',
      width: '15%',
      type: ColumnType.custom,
      filterType: TableFilterType.select,
      options: GetOptionsFromEnum(TypeOfOgranisation, `Select Organisation`),
      render: (item: RequestListingItem): React.ReactNode => {
        return (
          <>
            {
              TYPE_OF_ORGANISATION.find(
                (one) => one.value === item.organizationType,
              )?.label
            }
          </>
        );
      },
    },
    {
      name: 'createdAt',
      label: 'Requested At',
      width: '12%',
      type: ColumnType.custom,
      sortable: true,
      render: (item: RequestListingItem): React.ReactNode => {
        return <>{generateLabel(item.createdAt)}</>;
      },
    },
    {
      name: 'status',
      label: 'Status',
      width: '15%',
      type: ColumnType.custom,
      filterType: TableFilterType.select,
      options: GetOptionsFromEnum(RequestManagementStatus, `Select status`),
      render: (item: RequestListingItem): React.ReactNode => {
        const statusAction =
          statusLabels[item.status as RequestManagementStatus];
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
      name: 'id',
      label: 'Actions',
      width: '10%',
      isShowTooltip: false,
      type: ColumnType.custom,
      render: actionsRenderer<RequestListingItem, RequestManagementAction>(
        actionLabels,
      ),
    },
  ];
  return VendorRequestTableHeaders;
}

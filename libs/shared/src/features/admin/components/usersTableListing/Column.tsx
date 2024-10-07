import {
  ColumnDefinition,
  ColumnType,
  TableFilterType,
  transformType,
} from '@/types';
import {
  StatusManagementActionUser,
  UserListingItem,
  UserManagementAction,
  UserStatusBaseAction,
} from '../../types';
import {
  TableActionDescriptor,
  actionsRenderer,
} from '@/components/Table/ActionRenderers';

import { ADMIN_ENDPOINTS } from 'constants/endpoints';
import { GetOptionsFromEnum } from 'lib/helper/functional';
import { TableStatusText } from '@/components/Table/TableStatusText';
import { USER_TABLE_FILTER_OPTIONS } from '../../constant/static';

// Assuming you have defined the columns like this:-
export const actionLabels: {
  [key in UserManagementAction]: TableActionDescriptor;
} = {
  [UserManagementAction.VIEW]: {
    label: 'View Details',
    color: 'black',
    link: ADMIN_ENDPOINTS.USERS_MANAGEMENT.HOME,
    isParamLink: true,
  },
  [UserManagementAction.ENABLE]: {
    label: 'Activate',
    color: 'black',
  },
  [UserManagementAction.DISABLE]: {
    label: 'Deactivate',
    color: 'black',
  },
  [UserManagementAction.NONE]: {
    label: 'NONE',
    color: 'black',
  },
};
export const statusLabels: {
  [key in StatusManagementActionUser]: TableActionDescriptor;
} = {
  [StatusManagementActionUser.ENABLE]: {
    label: 'Active',
    color: 'white',
    backgroundColor: '#006826',
  },
  [StatusManagementActionUser.DISABLE]: {
    label: 'InActive',
    color: 'white',
    backgroundColor: '#C30000',
  },
  [StatusManagementActionUser.NONE]: {
    label: 'NONE',
    color: 'white',
    backgroundColor: '#C30000',
  },
};

export const UserListingTableHeaders: ReadonlyArray<
  ColumnDefinition<UserListingItem>
> = [
  {
    name: 'fullName',
    label: 'Full Name',
    width: '10%',
    type: ColumnType.text,
    sortable: true,
    filterType: TableFilterType.text,
  },
  {
    name: 'email',
    label: 'Email',
    width: '15%',
    type: ColumnType.text,
    transform: transformType.BOLD,
    filterType: TableFilterType.text,
  },
  {
    name: 'phoneNumber',
    label: 'Phone Number',
    width: '10%',
    type: ColumnType.text,
    filterType: TableFilterType.text,
  },
  {
    name: 'joiningDate',
    label: 'Joining Date',
    width: '10%',
    type: ColumnType.date,
    sortable: true,
  },
  {
    name: 'isPhoneVerified',
    label: 'Phone Verified',
    width: '10%',
    type: ColumnType.custom,
    filterType: TableFilterType.select,
    options: USER_TABLE_FILTER_OPTIONS.IS_PHONE_VERIFIED,
    render: (item: UserListingItem): React.ReactNode => {
      return item.isPhoneVerified ? <div>Yes</div> : <div>No</div>;
    },
  },
  {
    name: 'isVendor',
    label: 'Vendor',
    width: '10%',
    type: ColumnType.custom,
    filterType: TableFilterType.select,
    options: USER_TABLE_FILTER_OPTIONS.IS_VENDOR,
    render: (item: UserListingItem): React.ReactNode => {
      return item?.isVendor ? <div>Yes</div> : <div>No</div>;
    },
  },

  {
    name: 'isEmailVerified',
    label: 'Email Verified',
    width: '10%',
    type: ColumnType.custom,
    filterType: TableFilterType.select,
    options: USER_TABLE_FILTER_OPTIONS.IS_EMAIL_VERIFIED,
    render: (item: UserListingItem): React.ReactNode => {
      return item.isEmailVerified ? <div>Yes</div> : <div>No</div>;
    },
  },
  {
    name: 'isActive',
    label: 'Status',
    width: '10%',
    type: ColumnType.custom,
    filterType: TableFilterType.select,
    options: GetOptionsFromEnum(UserStatusBaseAction, `Select status`),
    render: (item: UserListingItem): React.ReactNode => {
      const statusAction =
        statusLabels[
          item.isActive
            ? StatusManagementActionUser.ENABLE
            : (StatusManagementActionUser.DISABLE as StatusManagementActionUser)
        ];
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
    render: actionsRenderer<UserListingItem, UserManagementAction>(
      actionLabels,
    ),
  },
];

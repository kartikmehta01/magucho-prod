import { UserListingItem, UserManagementAction } from '../../types';

import { ActionStateReader } from '@/components/Table/ActionContext';

export class UserListActionContext
  implements ActionStateReader<UserListingItem>
{
  public isEnabled(
    actionType: UserManagementAction,
    user: UserListingItem,
  ): boolean {
    switch (actionType) {
      case UserManagementAction.ENABLE:
        return !user.isActive;
      case UserManagementAction.DISABLE:
        return user.isActive;
      case UserManagementAction.NONE:
        return false;
      default:
        return true;
    }
  }
}

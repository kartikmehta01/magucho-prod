import {
  RequestListingItem,
  RequestManagementAction,
  RequestManagementStatus,
} from '../../types';

import { ActionStateReader } from '@/components/Table/ActionContext';

export class VendorRequestActionContext
  implements ActionStateReader<RequestListingItem>
{
  public isEnabled(
    actionType: RequestManagementAction,
    request: RequestListingItem,
  ): boolean {
    const { status } = request;
    switch (actionType) {
      case RequestManagementAction.PROCESS_REQUEST:
        return status === RequestManagementStatus.NEW;
      case RequestManagementAction.SEND_INVITE:
        return status === RequestManagementStatus.INVITE_READY;
      case RequestManagementAction.RESEND_INVITE:
        return status === RequestManagementStatus.INVITED;
      case RequestManagementAction.APPROVE_REQUEST:
        return status === RequestManagementStatus.SUBMITTED;
      case RequestManagementAction.DENY_REQUEST:
        return !(
          status === RequestManagementStatus.REJECTED ||
          status === RequestManagementStatus.APPROVED
        );
      case RequestManagementAction.VIEW_FORM:
        return (
          status !== RequestManagementStatus.NEW &&
          status !== RequestManagementStatus.SUBMITTED
        );
      case RequestManagementAction.VIEW_DETAILS:
        return status === RequestManagementStatus.SUBMITTED;
      default:
        return false; // Disable any other action by default
    }
  }
}

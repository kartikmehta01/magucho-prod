import {
  ConciergeItem,
  ConciergeManagementAction,
  ConciergeRequestStatus,
} from '../../types';

import { ActionStateReader } from '@/components/Table/ActionContext';

export class ConciergeListActionContext
  implements ActionStateReader<ConciergeItem>
{
  public isEnabled(
    actionType: ConciergeManagementAction,
    conciergeRequest: ConciergeItem,
  ): boolean {
    switch (actionType) {
      case ConciergeManagementAction.VIEW:
        return true;
      case ConciergeManagementAction.NONE:
        return false;
      case ConciergeManagementAction.UPDATE:
        return conciergeRequest.status !== ConciergeRequestStatus.CLOSED;
      default:
        return true;
    }
  }
}

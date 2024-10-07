import {
  TrainingListingItem,
  TrainingManagementAction,
} from '@/features/training/types';

import { ActionStateReader } from '@/components/Table/ActionContext';
import { StatusManagementAction } from '@/types';

// This kind of component will belongs to its own table
export class TrainingListActionsContext
  implements ActionStateReader<TrainingListingItem>
{
  public isEnabled(
    actionType: TrainingManagementAction,
    training: TrainingListingItem,
  ): boolean {
    switch (actionType) {
      case TrainingManagementAction.PUBLISHED:
        return (
          training.status === StatusManagementAction.UNLISTED ||
          training.status === StatusManagementAction.APPROVED ||
          training.status === StatusManagementAction.EXPIRED
        );
      case TrainingManagementAction.WITHDRAW:
        return training.status === StatusManagementAction.PENDING;
      case TrainingManagementAction.EDIT:
        return (
          training.status === StatusManagementAction.DRAFT ||
          training.status === StatusManagementAction.REVIEW_REQUESTED ||
          training.status === StatusManagementAction.UNLISTED ||
          training.status === StatusManagementAction.APPROVED ||
          training.status === StatusManagementAction.EXPIRED ||
          training.status === StatusManagementAction.PENDING
        );
      case TrainingManagementAction.DELETE:
        return (
          training.status === StatusManagementAction.DRAFT ||
          training.status === StatusManagementAction.REVIEW_REQUESTED ||
          training.status === StatusManagementAction.APPROVED
        );

      case TrainingManagementAction.DRAFT:
        return false;
      case TrainingManagementAction.VIEW_REMARKS:
        return training.status === StatusManagementAction.REVIEW_REQUESTED;
      case TrainingManagementAction.UNLISTED:
        return training.status === StatusManagementAction.PUBLISHED;
      case TrainingManagementAction.PENDING:
        return training.status === StatusManagementAction.DRAFT;
      case TrainingManagementAction.NONE:
      case TrainingManagementAction.REVIEW_REQUESTED:
        return false;
      default:
        return true;
    }
  }
}

import { StatusManagementAction } from '@/types';
import { ExperienceListingItem, ExperienceManagementAction } from '../../types';

import { ActionStateReader } from '@/components/Table/ActionContext';

// This kind of component will belongs to its own table
export class ExperienceListActionsContext
  implements ActionStateReader<ExperienceListingItem>
{
  public isEnabled(
    actionType: ExperienceManagementAction,
    experience: ExperienceListingItem,
  ): boolean {
    switch (actionType) {
      case ExperienceManagementAction.PUBLISHED:
        return (
          experience.status === StatusManagementAction.UNLISTED ||
          experience.status === StatusManagementAction.APPROVED ||
          experience.status === StatusManagementAction.EXPIRED
        );
      case ExperienceManagementAction.WITHDRAW:
        return experience.status === StatusManagementAction.PENDING;
      case ExperienceManagementAction.EDIT:
        return (
          experience.status === StatusManagementAction.DRAFT ||
          experience.status === StatusManagementAction.REVIEW_REQUESTED ||
          experience.status === StatusManagementAction.UNLISTED ||
          experience.status === StatusManagementAction.APPROVED ||
          experience.status === StatusManagementAction.EXPIRED ||
          experience.status === StatusManagementAction.PENDING
        );
      case ExperienceManagementAction.DELETE:
        return (
          experience.status === StatusManagementAction.DRAFT ||
          experience.status === StatusManagementAction.REVIEW_REQUESTED ||
          experience.status === StatusManagementAction.APPROVED
        );
      case ExperienceManagementAction.PUBLISHED:
      case ExperienceManagementAction.DRAFT:
        return false;
      case ExperienceManagementAction.UNLISTED:
        return experience.status === StatusManagementAction.PUBLISHED;
      case ExperienceManagementAction.PENDING:
        return experience.status === StatusManagementAction.DRAFT;
      case ExperienceManagementAction.PENDING:
        return experience.status === StatusManagementAction.PENDING;
      case ExperienceManagementAction.NONE:
      case ExperienceManagementAction.REVIEW_REQUESTED:
        return false;
      case ExperienceManagementAction.VIEW_REMARKS:
        return experience.status === StatusManagementAction.REVIEW_REQUESTED;
      default:
        return true;
    }
  }
}

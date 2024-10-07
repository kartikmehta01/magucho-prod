import { ActionStateReader } from '@/components/Table/ActionContext';
import { ExperienceListingItem } from '../../types';
import { AdminAssetActions } from '@/features/product/types';
import { StatusManagementAction } from '@/types';

// This kind of component will belongs to its own table
export class ExperienceListActionsContextAdmin
  implements ActionStateReader<ExperienceListingItem>
{
  public isEnabled(
    actionType: AdminAssetActions,
    experience: ExperienceListingItem,
  ): boolean {
    switch (actionType) {
      case AdminAssetActions.UNLISTED:
        return experience.status === StatusManagementAction.PUBLISHED;
      case AdminAssetActions.APPROVED:
      case AdminAssetActions.REVIEW_REQUESTED:
        return experience.status === StatusManagementAction.PENDING;
      case AdminAssetActions.DETAILS:
        return true;
      default:
        return false;
    }
  }
}

import { ActionStateReader } from '@/components/Table/ActionContext';
import { TrainingListingItem } from '../../types';
import { AdminAssetActions } from '@/features/product/types';
import { StatusManagementAction } from '@/types';

// This kind of component will belongs to its own table
export class TrainingListActionsContextAdmin
  implements ActionStateReader<TrainingListingItem>
{
  public isEnabled(
    actionType: AdminAssetActions,
    training: TrainingListingItem,
  ): boolean {
    switch (actionType) {
      case AdminAssetActions.APPROVED:
      case AdminAssetActions.REVIEW_REQUESTED:
        return training.status === StatusManagementAction.PENDING;
      case AdminAssetActions.DETAILS:
        return true;
      case AdminAssetActions.UNLISTED:
        return training.status === StatusManagementAction.PUBLISHED;
      default:
        return false;
    }
  }
}

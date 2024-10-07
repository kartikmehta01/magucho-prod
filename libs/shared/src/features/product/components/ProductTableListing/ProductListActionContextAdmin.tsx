import { ActionStateReader } from '@/components/Table/ActionContext';
import { AdminAssetActions, ProductListingItem } from '../../types';

// This kind of component will belongs to its own table
export class ProductListActionsContextAdmin
  implements ActionStateReader<ProductListingItem>
{
  public isEnabled(
    actionType: AdminAssetActions,
    product: ProductListingItem,
  ): boolean {
    switch (actionType) {
      case AdminAssetActions.UNLISTED:
        return product.status === 'PUBLISHED';
      case AdminAssetActions.APPROVED:
      case AdminAssetActions.REVIEW_REQUESTED:
        return product.status === 'PENDING';
      case AdminAssetActions.DETAILS:
        return true;
      default:
        return false;
    }
  }
}

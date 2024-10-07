import { ProductListingItem, ProductManagementAction } from '../../types';

import { ActionStateReader } from '@/components/Table/ActionContext';

// This kind of component will belongs to its own table
export class ProductListActionsContext
  implements ActionStateReader<ProductListingItem>
{
  public isEnabled(
    actionType: ProductManagementAction,
    product: ProductListingItem,
  ): boolean {
    switch (actionType) {
      case ProductManagementAction.PUBLISHED:
        return product.status === 'UNLISTED' || product.status === 'APPROVED';
      case ProductManagementAction.WITHDRAW:
        return product.status === 'PENDING';
      case ProductManagementAction.EDIT:
        return (
          product.status === 'DRAFT' ||
          product.status === 'REVIEW_REQUESTED' ||
          product.status === 'UNLISTED' ||
          product.status === 'APPROVED' ||
          product.status === 'PENDING'
        );
      case ProductManagementAction.DELETE:
        return (
          product.status === 'DRAFT' ||
          product.status === 'REVIEW_REQUESTED' ||
          product.status === 'APPROVED'
        );
      case ProductManagementAction.PUBLISHED:
      case ProductManagementAction.DRAFT:
        return product.status === 'APPROVED' || product.status === 'UNLISTED';
      case ProductManagementAction.UNLISTED:
        return product.status === 'PUBLISHED';
      case ProductManagementAction.PENDING:
        return product.status === 'DRAFT';
      case ProductManagementAction.NONE:
      case ProductManagementAction.REVIEW_REQUESTED:
        return false;
      default:
        return true;
    }
  }
}

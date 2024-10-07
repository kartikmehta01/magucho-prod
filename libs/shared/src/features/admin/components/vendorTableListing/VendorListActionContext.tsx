import { ActionStateReader } from '@/components/Table/ActionContext';
import { VendorListingItem, VendorManagementAction } from '../../types';

// This kind of component will belongs to its own table
export class VendorListActionContext
  implements ActionStateReader<VendorListingItem>
{
  public isEnabled(
    actionType: VendorManagementAction,
    vendor: VendorListingItem,
  ): boolean {
    switch (actionType) {
      case VendorManagementAction.ACTIVE:
        return !vendor.isActive;
      case VendorManagementAction.INACTIVE:
        return vendor.isActive;
      case VendorManagementAction.NONE:
        return false;
      case VendorManagementAction.VIEW:
        return true;
      default:
        return true;
    }
  }
}

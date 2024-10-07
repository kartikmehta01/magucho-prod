import { APIS_ENDPOINTS } from 'constants/endpoints';
import {
  AdminAssetActions,
  ProductListingItem,
  ProductManagementAction,
} from '../../types';
import { PRODUCT_ACTIONS } from 'constants/static';

export const handleActions = (
  pendingAction: ProductManagementAction | AdminAssetActions,
  product: ProductListingItem | undefined, // Replace with the actual product type
  updateProductStatus: ({
    id,
    status,
  }: {
    id?: string;
    status?: string;
    url: string;
  }) => void, // Replace with the actual type
  deleteProduct: (productId: string | undefined) => void, // Replace with the actual type
  setPendingAction: React.Dispatch<
    React.SetStateAction<ProductManagementAction | AdminAssetActions>
  >,
): void => {
  switch (pendingAction) {
    case ProductManagementAction.NONE:
      break;
    case ProductManagementAction.DRAFT:
    case ProductManagementAction.PENDING:
    case ProductManagementAction.PUBLISHED:
    case ProductManagementAction.UNLISTED:
      updateProductStatus({
        id: product?.id,
        status: pendingAction,
        url: APIS_ENDPOINTS.vendorApiEndpoints.createProductStep1,
      });
      break;
    case ProductManagementAction.WITHDRAW:
      updateProductStatus({
        id: product?.id,
        status: ProductManagementAction.DRAFT,
        url: APIS_ENDPOINTS.vendorApiEndpoints.createProductStep1,
      });
      break;
    case AdminAssetActions.APPROVED:
    case AdminAssetActions.REVIEW_REQUESTED:
      updateProductStatus({
        id: product?.id,
        status: pendingAction,
        url: APIS_ENDPOINTS.vendorApiEndpoints.createProductStep1,
      });
      break;
    case ProductManagementAction.DELETE:
      deleteProduct(product?.id);
      break;
    default:
      break;
  }
  setPendingAction(ProductManagementAction.NONE);
};

export const handleModalContent = ({
  action,
  setTitle,
  setContent,
}: {
  action: ProductManagementAction | AdminAssetActions;
  setTitle: React.Dispatch<React.SetStateAction<string>>;
  setContent: React.Dispatch<React.SetStateAction<string>>;
}) => {
  switch (action) {
    case ProductManagementAction.NONE:
      break;
    case ProductManagementAction.DRAFT:
      setTitle(PRODUCT_ACTIONS.DRAFT.title);
      setContent(PRODUCT_ACTIONS.DRAFT.content);
      break;
    case ProductManagementAction.PENDING:
      setTitle(PRODUCT_ACTIONS.REVIEW_REQUEST.title);
      setContent(PRODUCT_ACTIONS.REVIEW_REQUEST.content);
      break;
    case ProductManagementAction.PUBLISHED:
      setTitle(PRODUCT_ACTIONS.PUBLISH.title);
      setContent(PRODUCT_ACTIONS.PUBLISH.content);
      break;
    case ProductManagementAction.UNLISTED:
      setTitle(PRODUCT_ACTIONS.UNLIST.title);
      setContent(PRODUCT_ACTIONS.UNLIST.content);
      break;
    case ProductManagementAction.DELETE:
      setTitle(PRODUCT_ACTIONS.DELETE.title);
      setContent(PRODUCT_ACTIONS.DELETE.content);
      break;
    case AdminAssetActions.APPROVED:
      setTitle(PRODUCT_ACTIONS.APPROVED.title);
      setContent(PRODUCT_ACTIONS.APPROVED.content);
      break;
    case AdminAssetActions.REVIEW_REQUESTED:
      setTitle(PRODUCT_ACTIONS.REQUEST_CHANGE.title);
      setContent(PRODUCT_ACTIONS.REQUEST_CHANGE.content);
      break;
    case ProductManagementAction.WITHDRAW:
      setTitle(PRODUCT_ACTIONS.WITHDRAW.title);
      setContent(PRODUCT_ACTIONS.WITHDRAW.content);
      break;
    default:
      break;
  }
};

export const checkPendingActionProduct = <T>(pendingAction: T) => {
  return (
    pendingAction === ProductManagementAction.UNLISTED ||
    pendingAction === ProductManagementAction.DRAFT ||
    pendingAction === ProductManagementAction.DELETE ||
    pendingAction === ProductManagementAction.PUBLISHED ||
    pendingAction === ProductManagementAction.PENDING ||
    pendingAction === AdminAssetActions.APPROVED ||
    pendingAction === ProductManagementAction.WITHDRAW ||
    pendingAction === AdminAssetActions.REVIEW_REQUESTED
  );
};

import 'assets/style/vendor-styles';

import { ADMIN_ENDPOINTS } from 'constants/endpoints';
import { AssestTypes } from '@/types';
import AssetInformation from '@/components/AssetInformation';
import type { Metadata } from 'next';
import { ROLES } from '@/features/authentication/types';

export const metadata: Metadata = {
  title: 'Product Information',
  description: 'Magucho',
};

export default function ProductInformation() {
  return (
    <AssetInformation
      role={ROLES.admin}
      name="Product"
      assetType={AssestTypes.PRODUCT}
      baseLink={ADMIN_ENDPOINTS.ASSET_MANAGMENT.PRODUCT.HOME}
      slug="product-slug"
      // infoPage={ADMIN_ENDPOINTS.ASSET_MANAGMENT.PRODUCT.info}
      // bookingsPage={ADMIN_ENDPOINTS.ASSET_MANAGMENT.PRODUCT.booking}
      // ratingsPage={ADMIN_ENDPOINTS.ASSET_MANAGMENT.PRODUCT.review_rating}
      // schedulePage={ADMIN_ENDPOINTS.ASSET_MANAGMENT.PRODUCT.schedule}
      // pricingPage={ADMIN_ENDPOINTS.ASSET_MANAGMENT.PRODUCT.pricingOption}
      // sharingPage={ADMIN_ENDPOINTS.ASSET_MANAGMENT.PRODUCT.sharing}
    />
  );
}

import 'assets/style/vendor-styles';

import { AssestTypes, PageParmsSlug } from '@/types';
import AssetInformation from '@/components/AssetInformation';
import type { Metadata } from 'next';
import { ROLES } from '@/features/authentication/types';
import { VENDOR_ENDPOINTS } from 'constants/endpoints';

export const metadata: Metadata = {
  title: 'Product Information',
  description: 'Magucho',
};

export default function ProductInfo({ params: { slug } }: PageParmsSlug) {
  return (
    <AssetInformation
      role={ROLES.vendor}
      name="Product"
      assetType={AssestTypes.PRODUCT}
      baseLink={`${VENDOR_ENDPOINTS.ASSET_MANAGMENT.PRODUCT.HOME}/${slug}`}
      slug={slug}
      // infoPage={VENDOR_ENDPOINTS.ASSET_MANAGMENT.PRODUCT.info}
      // bookingsPage={VENDOR_ENDPOINTS.ASSET_MANAGMENT.PRODUCT.booking}
      // ratingsPage={VENDOR_ENDPOINTS.ASSET_MANAGMENT.PRODUCT.review_rating}
      // schedulePage={VENDOR_ENDPOINTS.ASSET_MANAGMENT.PRODUCT.schedule}
      // pricingPage={VENDOR_ENDPOINTS.ASSET_MANAGMENT.PRODUCT.price_options}
      // sharingPage={VENDOR_ENDPOINTS.ASSET_MANAGMENT.PRODUCT.referral_request}
    />
  );
}

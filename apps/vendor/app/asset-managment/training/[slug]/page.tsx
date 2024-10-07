import 'assets/style/vendor-styles';
import { AssestTypes, PageParmsSlug } from '@/types';
import AssetInformation from '@/components/AssetInformation';
import type { Metadata } from 'next';
import { ROLES } from '@/features/authentication/types';
import { VENDOR_ENDPOINTS } from 'constants/endpoints';

export const metadata: Metadata = {
  title: 'Training Information',
  description: 'Magucho',
};

export default function TrainingInfo({ params: { slug } }: PageParmsSlug) {
  return (
    <AssetInformation
      role={ROLES.vendor}
      name="Training"
      assetType={AssestTypes.TRAINING}
      slug={slug}
      baseLink={`${VENDOR_ENDPOINTS.ASSET_MANAGMENT.TRAINING.HOME}/${slug}`}
    />
  );
}

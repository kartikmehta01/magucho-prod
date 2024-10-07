import 'assets/style/vendor-styles';

import { AssestTypes, PageParmsSlug } from '@/types';
import AssetInformation from '@/components/AssetInformation';
import type { Metadata } from 'next';
import { ROLES } from '@/features/authentication/types';
import { VENDOR_ENDPOINTS } from 'constants/endpoints';

export const metadata: Metadata = {
  title: 'Experience Information',
  description: 'Magucho',
};
const ExperienceInfo = ({ params: { slug } }: PageParmsSlug) => {
  return (
    <AssetInformation
      role={ROLES.vendor}
      name="Experience"
      slug={slug}
      assetType={AssestTypes.EXPERIENCE}
      baseLink={`${VENDOR_ENDPOINTS.ASSET_MANAGMENT.EXPERIENCE.HOME}/${slug}`}
    />
  );
};

export default ExperienceInfo;

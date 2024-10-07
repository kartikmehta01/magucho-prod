import 'assets/style/vendor-styles';

import { ADMIN_ENDPOINTS } from 'constants/endpoints';
import { AssestTypes, PageParmsSlug } from '@/types';
import AssetInformation from '@/components/AssetInformation';
import type { Metadata } from 'next';
import { ROLES } from '@/features/authentication/types';

export const metadata: Metadata = {
  title: 'Experience Information',
  description: 'Magucho',
};

export default function ExperienceInformation({
  params: { slug },
}: PageParmsSlug) {
  return (
    <AssetInformation
      role={ROLES.admin}
      name="Experience"
      assetType={AssestTypes.EXPERIENCE}
      slug={slug}
      baseLink={`${ADMIN_ENDPOINTS.ASSET_MANAGMENT.EXPERIENCE.HOME}/${slug}`}
    />
  );
}

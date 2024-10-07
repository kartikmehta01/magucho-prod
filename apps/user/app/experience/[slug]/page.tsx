import 'assets/style/styles';

import { AssestTypes, PageParmsSlug } from '@/types';

import { APIS_ENDPOINTS } from 'constants/endpoints';
import AssetDesktopView from '@/components/AssetDetailView/AssetDesktopView';
import AssetMobileView from '@/components/AssetDetailView/AssetMobileView';
import { ExperienceDetails as ExperienceDetailsProps } from '@/features/experience/types';
import { Metadata } from 'next';
import { getAssetThumbnailImage } from 'lib/helper/functional';
import { handleAndSetToken } from 'lib/helper/server.session.helper';
import { preapareMetaData } from 'lib/helper/metadata.helper';
import { redirect } from 'next/navigation';

export async function generateMetadata({
  params,
}: PageParmsSlug): Promise<Metadata> {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_BASE_URL}${APIS_ENDPOINTS.experienceApiEndpoints.HOME}/${params.slug}`,
    {
      next: { revalidate: 0 },
    },
  );
  const data = await response.json();
  const experience = data?.data as ExperienceDetailsProps;
  return preapareMetaData({
    title: experience?.name,
    description: experience?.shortDescription,
    imageUrl: getAssetThumbnailImage(experience?.images),
  });
}

export default async function ExperienceDetails({ params }: PageParmsSlug) {
  const headers: any = {
    'Content-Type': 'application/json',
  };

  const token = await handleAndSetToken();
  if (token) {
    headers['authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_BASE_URL}${APIS_ENDPOINTS.experienceApiEndpoints.HOME}/${params.slug}`,
    {
      headers,
      next: {
        revalidate: 0,
        tags: [`${AssestTypes.EXPERIENCE}-${params.slug}`],
      },
    },
  );
  const data = await response.json();
  const experience = data.data as ExperienceDetailsProps;
  if (!experience) {
    redirect('/');
  }
  return (
    <div className="main-container full-page-height">
      {experience && (
        <>
          <AssetDesktopView
            slug={params?.slug}
            asset={experience}
            typeOfAsset={AssestTypes.EXPERIENCE}
          />
          <AssetMobileView
            slug={params?.slug}
            asset={experience}
            typeOfAsset={AssestTypes.EXPERIENCE}
          />
        </>
      )}
    </div>
  );
}

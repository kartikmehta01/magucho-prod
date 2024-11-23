import 'assets/style/styles';

import { AssestTypes, PageParmsSlug } from '@/types';

import { APIS_ENDPOINTS } from 'constants/endpoints';
import AssetDesktopView from '@/components/AssetDetailView/AssetDesktopView';
import AssetMobileView from '@/components/AssetDetailView/AssetMobileView';
import type { Metadata } from 'next';
import { TrainingDetails } from '@/features/training/types';
import { getAssetThumbnailImage } from 'lib/helper/functional';
import { handleAndSetToken } from 'lib/helper/server.session.helper';
import { preapareMetaData } from 'lib/helper/metadata.helper';
import { redirect } from 'next/navigation';

export async function generateMetadata({
  params,
}: PageParmsSlug): Promise<Metadata> {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_BASE_URL}${APIS_ENDPOINTS.trainingApiEndpoints.HOME}/${params.slug}`,
    {
      next: { revalidate: 0 },
    },
  );
  const data = await response?.json();
  const training = data?.data as TrainingDetails;
  return preapareMetaData({
    title: training?.name,
    description: training?.shortDescription,
    imageUrl: getAssetThumbnailImage(training?.images),
  });
}

export default async function TrainingDetailsPage({ params }: PageParmsSlug) {
  const headers: any = {
    'Content-Type': 'application/json',
  };

  const token = await handleAndSetToken();
  if (token) {
    headers['authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_BASE_URL}${APIS_ENDPOINTS.trainingApiEndpoints.HOME}/${params.slug}`,
    {
      headers,
      next: {
        revalidate: 0,
        tags: [`${AssestTypes.TRAINING}-${params.slug}`],
      },
    },
  );
  const data = await response.json();
  const training = data.data as TrainingDetails;
  if (!training) {
    redirect('/');
  }

  return (
    <div className="main-container full-page-height">
      {training && (
        <>
          <AssetDesktopView
            slug={params?.slug}
            asset={training}
            typeOfAsset={AssestTypes.TRAINING}
          />
          <AssetMobileView
            slug={params?.slug}
            asset={training}
            typeOfAsset={AssestTypes.TRAINING}
          />
        </>
      )}
    </div>
  );
}

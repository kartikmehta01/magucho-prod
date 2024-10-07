import 'assets/style/styles';

import { APIS_ENDPOINTS } from 'constants/endpoints';
import AssetDesktopView from '@/components/AssetDetailView/AssetDesktopView';
import AssetMobileView from '@/components/AssetDetailView/AssetMobileView';
import { AssestTypes, PageParmsSlug } from '@/types';
import { ProductDetails } from '@/features/product/types';
import { preapareMetaData } from 'lib/helper/metadata.helper';
import { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';

export async function generateMetadata({
  params,
}: PageParmsSlug): Promise<Metadata> {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_BASE_URL}${APIS_ENDPOINTS.productApiEndpoints.HOME}/${params.slug}`,
    {
      next: { revalidate: 0 },
    },
  );
  const data = await response.json();
  const training = data.data as ProductDetails;
  return preapareMetaData({
    title: training?.name,
    description: training?.shortDescription,
    imageUrl: training?.images[0]?.publicUrl,
  });
}

export default async function ProductDetails({ params }: PageParmsSlug) {
  const cookieStore = cookies();
  const token = cookieStore.get('authOptions:token');
  const headers: any = {
    'Content-Type': 'application/json',
  };
  if (token) {
    headers['authorization'] = `Bearer ${token.value}`;
  }
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_BASE_URL}${APIS_ENDPOINTS.productApiEndpoints.HOME}/${params.slug}`,
    {
      headers,
      next: {
        revalidate: 0,
        tags: [`${AssestTypes.PRODUCT}-${params.slug}`],
      },
    },
  );
  const data = await response.json();
  const product = data.data as ProductDetails;
  if (!product) {
    redirect('/');
  }

  return (
    <div className="main-container full-page-height">
      {product && (
        <>
          <AssetDesktopView asset={product} typeOfAsset={AssestTypes.PRODUCT} />
          <AssetMobileView asset={product} typeOfAsset={AssestTypes.PRODUCT} />
        </>
      )}
    </div>
  );
}

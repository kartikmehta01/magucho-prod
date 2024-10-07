import 'assets/style/styles';

import { CategoryItem, PageParmsSlug } from '@/types';

import { APIS_ENDPOINTS } from 'constants/endpoints';
import { Container } from '@/React-Bootstrap';
import CustomImage from 'elements/ImageWithPlaceholder';
import ExploreListingWrapper from '@/View/ExploreListingWrapper';
import { Metadata } from 'next';
import PastAssetListing from '@/components/PastAsset/TopPasstAsset';
import { preapareMetaData } from 'lib/helper/metadata.helper';
import { redirect } from 'next/navigation';

export async function generateMetadata({
  params,
}: PageParmsSlug): Promise<Metadata> {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_BASE_URL}${APIS_ENDPOINTS.categoriesBySlug.replace('slug', params.slug)}`,
    {
      next: { revalidate: 0 },
    },
  );
  const data = await response.json();
  const categroDetails = data?.data as CategoryItem;
  return preapareMetaData({
    title: categroDetails?.name,
    description: categroDetails?.shortDescription,
    imageUrl: `${categroDetails?.images[0].publicUrl}?width=100`,
  });
}

export default async function ExploreCategoryDetails({
  params,
}: PageParmsSlug) {
  const headers: any = {
    'Content-Type': 'application/json',
  };

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_BASE_URL}${APIS_ENDPOINTS.categoriesBySlug.replace('slug', params.slug)}`,
    {
      headers,
      next: {
        revalidate: 0,
      },
    },
  );

  const data = await response.json();
  const categoryDetails = data.data as CategoryItem;
  if (!categoryDetails) {
    redirect('/');
  }
  return (
    <div className="main-container with-subheader">
      <div className="category-container">
        <section className="banner-section">
          <Container>
            <div className="content-section">
              <h2 className="section-title">{categoryDetails?.name}</h2>
              <p>{categoryDetails?.description}</p>
            </div>
            <CustomImage
              src={categoryDetails?.images[0].publicUrl ?? ''}
              alt={categoryDetails?.name ?? 'category'}
              width={560}
              height={250}
              className="category-bg"
            />
          </Container>
        </section>
        <ExploreListingWrapper slug={params.slug} />
        <PastAssetListing
          title={'Recap of Past Events Across <span>Categories</span>'}
        />
      </div>
    </div>
  );
}

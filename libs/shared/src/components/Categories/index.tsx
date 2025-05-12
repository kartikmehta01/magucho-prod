'use client';

import { CategoryItem, CategorySortType } from '@/types';
import { Container, Row } from '@/React-Bootstrap';
import { RIGHTARROWWHITE, defaultImage } from '@/assets/images';

import { APPLICATION_ENDPOINTS } from 'constants/endpoints';
import CategoryCard from './CategoryCard';
import ImageWithPlaceholder from '@/elements/ImageWithPlaceholder';
import Link from 'next/link';
import LoadingSpinner from '../LoadingSpinner';
import { getDefaultImage } from 'lib/helper/functional';
import { memo } from 'react';
import { useGetCategoriesListingQuery } from '@/service/categoryApi';

type CategoryProps = {
  title?: string;
  subTitle?: string;
  limit?: number;
  sort?: CategorySortType;
  page?: number;
  search?: string;
};

const Category = ({
  title,
  limit,
  subTitle,
  sort,
  page,
  search,
}: CategoryProps) => {
  const { isLoading, data } = useGetCategoriesListingQuery({
    limit,
    sort,
    page,
    search,
  });
  
  const categories = data?.data?.filter(category => category.enabled);

  if (isLoading) {
    return <LoadingSpinner extraClass="full-page-spinner" />;
  }

  return (
    <Container>
      <div className="header-with-btn">
        {title && (
          <h3
            className="section-title"
            dangerouslySetInnerHTML={{
              __html: title,
            }}
          />
        )}
        {subTitle ? (
          <h4 className="section-sub-title">{subTitle}</h4>
        ) : (
          <Link
            href={APPLICATION_ENDPOINTS.EXPLORE}
            type="button"
            className="btn-view cat-btn"
          >
            View all Categories
            <ImageWithPlaceholder
              src={RIGHTARROWWHITE}
              alt="Arrow"
              width={32}
              height={32}
            />
          </Link>
        )}
      </div>

      <Row>
        {categories?.map((item: CategoryItem) => (
          <CategoryCard
            key={item.name}
            slug={item.slug}
            title={item.name}
            description={item.description}
            image={getDefaultImage(item?.images, defaultImage)}
          />
        ))}
      </Row>
    </Container>
  );
};

export default memo(Category);

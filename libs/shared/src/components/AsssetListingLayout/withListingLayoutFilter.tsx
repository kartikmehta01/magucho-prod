'use client';

// TODO:Need to Work on Location Filter and Rating Filter

import React, { useEffect } from 'react';

// import ListingCarousel from 'elements/ListingCarousel';
import { Container } from '@/React-Bootstrap';
import DesktopFilters from '@/components/DesktopFilters';
import { FilterProvider } from 'context/FilterProvider';
import MobileFilter from '@/components/MobileFilter';
import SortFilter from '@/components/Filters/SortFilter';
import { TagsView } from '@/components/Filters/AssetsFilter';
import UrlFilterParser from '@/components/UrlFilterParser';
import { useGetCategoriesListingQuery } from '@/service/categoryApi';
import { useState } from 'react';

function withListingLayoutFilter<T>(
  Component: React.FC<T>,
  additionalProps?: any,
) {
  function WrappedListingComponent(props: T) {
    const [categoryList, setCategoryList] = useState<TagsView[]>();
    const { data } = useGetCategoriesListingQuery({});
    
    useEffect(() => {
      const categories = data?.data;
      if (categories?.length) {
        setCategoryList(
          categories.map((item) => {
            return {
              label: item.name,
              value: item.slug,
            };
          }),
        );
      }
    }, [data?.data]);

    return (
      <FilterProvider>
        <div className="main-container with-subheader">
          {/* PRODUCT/EXP/TRAINING PAGE Filter page html here */}
          <div className="product-filter-container">
            {/* Crousel might be needed */}
            {/* <section className="top-carousal p-0">
            <ListingCarousel />
          </section> */}
            <UrlFilterParser />
            <section className="filter-section">
              <Container>
                <div className="filter-main-container">
                  <DesktopFilters categoryList={categoryList} />
                  <div className="product-card-container">
                    <div className="container-title">
                      <SortFilter desktopType={true} />
                    </div>
                    <div className="pb-5">
                      <Component {...props} {...additionalProps} />
                    </div>
                  </div>
                </div>
              </Container>
              <MobileFilter categoryList={categoryList} />
            </section>
          </div>
        </div>
      </FilterProvider>
    );
  }

  WrappedListingComponent.displayName = `withListingLayoutFilter(${
    Component.displayName || Component.name || 'withListingLayoutFilter'
  })`;

  return WrappedListingComponent;
}

export default withListingLayoutFilter;

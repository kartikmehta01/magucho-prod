'use client';

import { AssestTypes, AssetFilter } from '@/types';
import { Col, Container, Row } from '@/React-Bootstrap';
import { useAppDispatch, useAppSelector } from 'hooks/storeHook';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import AssetCardImage from '@/components/AssetCard/image';
import AssetListing from '@/components/AssetListing';
import { ExperienceListingItem } from '../../types';
import ImageWithPlaceholder from '@/elements/ImageWithPlaceholder';
import InfiniteScroller from '@/features/pagination/components/InfiniteScroller';
import Link from 'next/link';
import { RIGHTARROWWHITE } from '@/assets/images';
import TopAssets from '@/components/TopAssets';
import { handleGetPrice } from 'constants/static';
import { setPageLoader } from '@/segments/loading.Slice';
import { useFilter } from 'context/FilterHook';
import { useGetFilteredExperienceMutation } from '@/service/experienceApi';
import usePagination from '@/features/pagination/hooks/usePagination';
import usePrevious from 'hooks/usePrevious';

interface IExperienceListingProps {
  topAssets?: boolean;
  limit?: number;
  upcomingAssets?: boolean;
  activeCategory?: string;
  companySlug?: string;
  isData?: React.Dispatch<React.SetStateAction<boolean>>;
  showEmptyList?: boolean;
}
function ExperienceListing({
  topAssets = false,
  limit,
  companySlug,
  upcomingAssets = false,
  activeCategory,
  isData,
  showEmptyList = true,
}: IExperienceListingProps) {
  //Using for filter context
  const {
    categories,
    sortFilter,
    tags,
    vendor,
    availableLocation,
    city,
    state,
    startDate,
    endDate,
    price,
  } = useFilter();

  //For holding Product List
  const [experienceData, setExperienceData] = useState<ExperienceListingItem[]>(
    [],
  );

  const autoScrollRef = useRef<HTMLDivElement>(null);

  const scrollToTop = useCallback(() => {
    if (autoScrollRef?.current) {
      autoScrollRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
      });
    }
  }, [autoScrollRef]);

  const dispatch = useAppDispatch(); // Using for loader
  const { isLoggedIn } = useAppSelector((state) => state.loggedInUser);
  const [getFilteredExperience, response] = useGetFilteredExperienceMutation(); //Mutation that we can pass to pagination hook

  // Memorizing the arguments
  const filterArgs = useMemo(() => {
    return {
      categories: activeCategory ? [activeCategory] : categories,
      sort: sortFilter,
      minPrice: handleGetPrice(price as string)?.min,
      maxPrice: handleGetPrice(price as string)?.max,
      tags,
      city,
      state,
      vendors: companySlug ? [companySlug] : vendor,
      locations: availableLocation,
      pageSize: limit ?? 6,
      page: 1,
      ...(startDate && { startDate }),
      ...(endDate && { endDate }),
    };
  }, [
    categories,
    sortFilter,
    tags,
    vendor,
    availableLocation,
    city,
    state,
    price,
    startDate,
    endDate,
  ]);

  //using pagination Hook
  const { pageInfo, setPageInfo, setFuncArgs, next, refecthData } =
    usePagination<AssetFilter>(
      getFilteredExperience,
      filterArgs,
      undefined,
      false,
    ); // Pagination Hook returns

  useEffect(() => {
    if (response.isLoading) {
      dispatch(setPageLoader(true));
    } else if (response.isSuccess && response.data.data) {
      setPageInfo(response.data.pageInfo);
      let newexperienceData;
      if (response.data.pageInfo && response.data.pageInfo.currentPage > 1) {
        newexperienceData = [...experienceData, ...response.data.data];
      } else {
        newexperienceData = response.data.data;
        setTimeout(() => {
          scrollToTop();
        }, 100);
      }
      setExperienceData(newexperienceData);
      if (isData && newexperienceData.length === 0) {
        isData(false);
      }
      dispatch(setPageLoader(false));
    } else {
      dispatch(setPageLoader(false));
    }
  }, [response]);

  const previousFilter = usePrevious(filterArgs);
  const previousLoginState = usePrevious(isLoggedIn);

  useEffect(() => {
    if (previousLoginState !== isLoggedIn && previousLoginState !== undefined) {
      refecthData();
    }
  }, [isLoggedIn]);

  useEffect(() => {
    if (JSON.stringify(previousFilter) !== JSON.stringify(filterArgs)) {
      setFuncArgs(filterArgs);
    }
  }, [filterArgs]);

  const filterToPassForViewAll = useMemo(() => {
    if (companySlug && activeCategory) {
      return `?categories=${activeCategory}&vendors=${companySlug}`;
    } else if (activeCategory) {
      return `?categories=${activeCategory}`;
    } else if (companySlug) {
      return `?vendors=${companySlug}`;
    } else {
      return '';
    }
  }, [companySlug, activeCategory]);

  if (upcomingAssets) {
    if (!experienceData || !experienceData?.length) return null;
    return (
      <>
        <section className="events top-experiences">
          <Container>
            <div className="header-with-btn">
              <h2 className="section-title">
                Top <span>Experiences</span>
              </h2>
              {experienceData && experienceData?.length >= 2 && (
                <Link
                  href={`/listing/experience${filterToPassForViewAll}`}
                  className="btn-view d-none d-md-block"
                >
                  View all Experiences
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
              {experienceData &&
                experienceData?.length > 0 &&
                experienceData.map((item) => (
                  <Col lg={6} key={item.slug}>
                    <AssetCardImage
                      asset={item}
                      typeOfAsset={AssestTypes.EXPERIENCE}
                    />
                  </Col>
                ))}
            </Row>
            {experienceData && experienceData?.length >= 2 && (
              <div className="text-center d-md-none">
                <Link
                  href={`/listing/experience${filterToPassForViewAll}`}
                  className="btn-view"
                >
                  View all Experiences
                  <ImageWithPlaceholder
                    src={RIGHTARROWWHITE}
                    alt="Arrow"
                    width={32}
                    height={32}
                  />
                </Link>
              </div>
            )}
          </Container>
        </section>
      </>
    );
  }

  if (topAssets) {
    return (
      <TopAssets
        typeOfAssets={AssestTypes.EXPERIENCE}
        title="Experience"
        isDataAvailable={experienceData?.length ? true : false}
        btnText="View all Experiences"
        filterForViewAll={filterToPassForViewAll}
      >
        <AssetListing
          colLg={3}
          colMd={3}
          colXs={3}
          listingData={experienceData}
          showEmptyList={showEmptyList}
          typeOfAsset={AssestTypes.EXPERIENCE}
        />
      </TopAssets>
    );
  }

  return (
    <InfiniteScroller next={next} height="500px">
      <AssetListing
        colLg={4}
        colMd={6}
        colXs={12}
        listingData={experienceData}
        autoScrollRef={autoScrollRef}
        typeOfAsset={AssestTypes.EXPERIENCE}
      />
    </InfiniteScroller>
  );
}

export default ExperienceListing;

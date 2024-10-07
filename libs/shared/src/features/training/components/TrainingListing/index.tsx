'use client';

import { AssestTypes, AssetFilter } from '@/types';
import { Button, Container } from '@/React-Bootstrap';
import { useAppDispatch, useAppSelector } from 'hooks/storeHook';
import { useEffect, useMemo, useState } from 'react';

import AssetCardSmall from '@/components/AssetCard/small';
import AssetListing from '@/components/AssetListing';
import CustomImage from 'elements/ImageWithPlaceholder';
import InfiniteScroller from '@/features/pagination/components/InfiniteScroller';
import { RIGHTARROWWHITE } from '@/assets/images';
import Slider from 'react-slick';
import TopAssets from '@/components/TopAssets';
import { TrainingListingItem } from '../../types';
import { handleGetPrice } from 'constants/static';
import { setPageLoader } from '@/segments/loading.Slice';
import { sliderSettings } from 'constants/ui';
import { useFilter } from 'context/FilterHook';
import { useGetFilteredTrainingMutation } from '@/service/trainingApi';
import usePagination from '@/features/pagination/hooks/usePagination';
import usePrevious from 'hooks/usePrevious';

interface TrainingListingProps {
  topAssets?: boolean;
  smallAsset?: boolean;
  limit?: number;
  activeCategory?: string;
  companySlug?: string;
  isData?: React.Dispatch<React.SetStateAction<boolean>>;
  showEmptyList?: boolean;
}
function TrainingListing({
  topAssets = false,
  smallAsset = false,
  limit,
  companySlug,
  activeCategory,
  isData,
  showEmptyList = true,
}: TrainingListingProps) {
  const {
    categories,
    sortFilter,
    tags,
    price,
    vendor,
    availableLocation,
    city,
    state,
    startDate,
    endDate,
  } = useFilter();
  //For holding Trainiing List
  const [trainingData, setTrainingData] = useState<TrainingListingItem[]>([]);

  const dispatch = useAppDispatch(); // Using for loader
  const { isLoggedIn } = useAppSelector((state) => state.loggedInUser);

  const [getFilteredTraining, response] = useGetFilteredTrainingMutation(); //Mutation that we can pass to pagination hook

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
    activeCategory,
    sortFilter,
    tags,
    vendor,
    availableLocation,
    state,
    city,
    startDate,
    endDate,
    price,
  ]);

  //using pagination Hook
  const { setPageInfo, setFuncArgs, next, refecthData } =
    usePagination<AssetFilter>(
      getFilteredTraining,
      filterArgs,
      undefined,
      false,
    );

  useEffect(() => {
    if (response.isLoading) {
      dispatch(setPageLoader(true));
    } else if (response.isSuccess && response.data.data) {
      setPageInfo(response.data.pageInfo);
      let newTrainingData;
      if (response.data.pageInfo && response.data.pageInfo.currentPage > 1) {
        newTrainingData = [...trainingData, ...response.data.data];
      } else {
        newTrainingData = response.data.data;
      }
      setTrainingData(newTrainingData);
      if (isData && newTrainingData.length === 0) {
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

  if (smallAsset) {
    if (!trainingData || !trainingData?.length) return null;
    return (
      <section className="training">
        <Container>
          <h3 className="section-title">
            New <span>Trainings</span>
          </h3>
          <p className="sub-text">
            Astronomy, Photography, Filming, Horseback riding we have a growing
            list everyday.
          </p>

          <div className="slider-container">
            <Slider {...sliderSettings}>
              {trainingData &&
                trainingData?.length > 0 &&
                trainingData.map((item) => (
                  <AssetCardSmall
                    asset={item}
                    key={item.name}
                    typeOfAsset={AssestTypes.TRAINING}
                  />
                ))}
            </Slider>
          </div>
          {trainingData && trainingData?.length >= 4 && (
            <div className="text-center">
              <Button variant="primary">
                Explore All
                <CustomImage
                  src={RIGHTARROWWHITE}
                  alt="Arrow"
                  width={32}
                  height={32}
                />
              </Button>
            </div>
          )}
        </Container>
      </section>
    );
  }

  if (topAssets) {
    return (
      <TopAssets
        typeOfAssets={AssestTypes.TRAINING}
        title="Trainings"
        btnText="View all trainings"
        isDataAvailable={trainingData?.length ? true : false}
        filterForViewAll={filterToPassForViewAll}
      >
        <AssetListing
          colLg={3}
          colMd={3}
          colXs={3}
          listingData={trainingData}
          showEmptyList={showEmptyList}
          typeOfAsset={AssestTypes.TRAINING}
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
        listingData={trainingData}
        typeOfAsset={AssestTypes.TRAINING}
      />
    </InfiniteScroller>
  );
}

export default TrainingListing;

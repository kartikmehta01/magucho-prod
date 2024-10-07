'use client';

import { AssestTypes, AssetFilter } from '@/types';
import { useAppDispatch, useAppSelector } from 'hooks/storeHook';
import { useEffect, useMemo, useState } from 'react';

import AssetListing from '@/components/AssetListing';
import InfiniteScroller from '@/features/pagination/components/InfiniteScroller';
import { NUMBER } from 'constants/number';
import { ProductListingItem } from '../../types';
import ProductLocation from '../modals/ProductLocation';
import TopAssets from '@/components/TopAssets';
import { setPageLoader } from '@/segments/loading.Slice';
import { useFilter } from 'context/FilterHook';
import { useGetFilteredProductsMutation } from '@/service/productApi';
import usePagination from '@/features/pagination/hooks/usePagination';

interface ProductListingProps {
  topAssets?: boolean;
  limit?: number;
  activeCategory?: string;
  companySlug?: string;
  isData?: React.Dispatch<React.SetStateAction<boolean>>;
}
export default function ProductListing({
  topAssets = false,
  limit,
  activeCategory,
  companySlug,
  isData,
}: ProductListingProps) {
  //Using for filter context
  const { selectedServiceLocation } = useAppSelector(
    (state) => state.locationSlice,
  );

  const { categories, sortFilter, tags, vendor, availableLocation } =
    useFilter();

  //For holding Product List
  const [productData, setProductData] = useState<ProductListingItem[]>([]);

  const [isValid, setIsValid] = useState(true);
  const [show, setShow] = useState(false);
  const dispatch = useAppDispatch(); // Using for loader

  const [getFilteredProducts, response] = useGetFilteredProductsMutation(); //Mutation that we can pass to pagination hook

  // Memorizing the arguments
  const filterArgs = useMemo(() => {
    if (selectedServiceLocation) {
      setIsValid(false);
    } else {
      setShow(true);
    }
    return {
      categories: activeCategory ? [activeCategory] : categories,
      sort: sortFilter,
      tags,
      vendors: vendor?.length
        ? vendor
        : companySlug
        ? ([companySlug] as string[])
        : undefined,
      locations: availableLocation,
      pageSize: limit ?? 6,
      page: 1,
      serviceLocation:
        selectedServiceLocation && !topAssets
          ? selectedServiceLocation
          : undefined,
    };
  }, [
    categories,
    activeCategory,
    sortFilter,
    tags,
    vendor,
    availableLocation,
    selectedServiceLocation,
    topAssets,
    companySlug,
  ]);
  //using pagination Hook
  const { pageLoader } = useAppSelector((state) => state.loadingSlice);
  const { setPageInfo, setFuncArgs, next } = usePagination<AssetFilter>(
    getFilteredProducts,
    filterArgs,
    topAssets ? false : isValid,
  ); // Pagination Hook returns

  //set arguments when filter changes
  useEffect(() => {
    if (!topAssets) {
      setFuncArgs(filterArgs);
    }
  }, [
    categories,
    sortFilter,
    tags,
    vendor,
    availableLocation,
    selectedServiceLocation,
  ]);

  useEffect(() => {
    if (topAssets) {
      setFuncArgs(filterArgs);
    }
  }, [topAssets]);

  useEffect(() => {
    if (response.isLoading) {
      dispatch(setPageLoader(true));
    } else if (response.isSuccess && response.data.data) {
      setPageInfo(response.data.pageInfo);
      let newproductData;
      if (response.data.pageInfo && response.data.pageInfo.currentPage > 1) {
        newproductData = [...productData, ...response.data.data];
      } else {
        newproductData = response.data.data;
      }
      setProductData(newproductData);
      if (isData && newproductData.length === 0) {
        isData(false);
      }
      dispatch(setPageLoader(false));
    }
  }, [response]);

  if (topAssets) {
    return (
      <TopAssets
        typeOfAssets={AssestTypes.PRODUCT}
        title="Product"
        btnText="View all Products"
        isDataAvailable={productData.length > 0 ? true : false}
      >
        <AssetListing
          colLg={3}
          colMd={3}
          colXs={3}
          listingData={productData}
          typeOfAsset={AssestTypes.PRODUCT}
        />
      </TopAssets>
    );
  }

  return (
    <InfiniteScroller next={next} height="500px">
      <ProductLocation
        show={show}
        handleClose={() => {
          setShow(false);
        }}
      />
      <AssetListing
        colLg={4}
        colMd={6}
        colXs={12}
        listingData={productData}
        typeOfAsset={AssestTypes.PRODUCT}
      />
    </InfiniteScroller>
  );
}

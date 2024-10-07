'use client';

import { AssestTypes, AssetListingItem } from '@/types';
import { Dispatch, SetStateAction, useRef } from 'react';

import AssetCard from '@/components/AssetCard';
import { Col } from '@/React-Bootstrap';
import EmptyList from '@/components/EmptyList';
import LoadingSpinner from '../LoadingSpinner';
import { useAppSelector } from 'hooks/storeHook';

interface AssetListingProps {
  listingData: AssetListingItem[];
  typeOfAsset: AssestTypes;
  colXs: number;
  colMd: number;
  colLg: number;
  Refetch?: Dispatch<SetStateAction<string>>;
  refetchContent?: string;
  autoScrollRef?: React.RefObject<HTMLDivElement>;
  showEmptyList?: boolean;
}

function AssetListing({
  listingData,
  typeOfAsset,
  colXs,
  colMd,
  colLg,
  autoScrollRef,
  showEmptyList = true,
}: AssetListingProps) {
  const { pageLoader } = useAppSelector((state) => state.loadingSlice);

  return (
    <>
      {listingData?.length > 0 ? (
        <>
          <div ref={autoScrollRef} style={{ position: 'absolute' }} />
          {listingData?.map((item, index) => (
            <Col xs={colXs} md={colMd} xxl={colLg} key={index}>
              <AssetCard assetItem={item} typeOfAsset={typeOfAsset} />
            </Col>
          ))}
          {pageLoader && <LoadingSpinner extraClass="listing-spinner" />}
        </>
      ) : pageLoader ? (
        <LoadingSpinner extraClass="listing-spinner" />
      ) : showEmptyList ? (
        <EmptyList listName={typeOfAsset} />
      ) : (
        <LoadingSpinner extraClass="listing-spinner" />
      )}
    </>
  );
}

export default AssetListing;

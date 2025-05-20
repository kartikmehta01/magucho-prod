'use client';

import { Dispatch, SetStateAction, useEffect, useMemo, useState } from 'react';
import { RatingRequest, RatingResponse, ReviewsResponse } from '../../types';
import {
  useGetRatingsMutation,
  useGetReviewsMutation,
} from '@/service/ratingApi';

import { APIS_ENDPOINTS } from 'constants/endpoints';
import AssetRatingSection from '../AssetRatingSection';
import InfiniteScroller from '@/features/pagination/components/InfiniteScroller';
import Link from 'next/link';
import { ROLES } from '@/features/authentication/types';
import RatingModal from '../ratingModal';
import ReviewListing from '../ReviewListing';
import { getRatingUrlTemplate } from '../../constant/helper';
import { pathToReviewApiMap } from '../../constant/static';
import { setPageLoader } from '@/segments/loading.Slice';
import { useAppDispatch } from 'hooks/storeHook';
import usePagination from '@/features/pagination/hooks/usePagination';
import { usePathname } from 'next/navigation';

type ReviewRatingListingProp = {
  id: string;
  isVendor?: boolean;
  avgRating?: number;
};

export default function ReviewRatingListing({
  id,
  isVendor,
  avgRating,
}: ReviewRatingListingProp) {
  const [attributesList, setAttributesList] = useState<RatingResponse[]>();
  const [reviewsList, setReviewsList] = useState<ReviewsResponse[]>();
  const pathName = usePathname();
  const [totalReviews, setTotalReviews] = useState<number>(0);
  const [getRatings, response] = useGetRatingsMutation();
  const [getReviews, responseOfReviews] = useGetReviewsMutation();
  const pathParts = (pathName ?? '').split('/');
  const firstPathSegment = pathParts[1] || '';

  const filterArgs = useMemo(() => {
    let url;
    if (id) {
      const urlTemplate = pathToReviewApiMap[firstPathSegment];
      url = urlTemplate && urlTemplate.replace('{id}', id);
    }
    return {
      url: isVendor
        ? APIS_ENDPOINTS.vendorApiEndpoints.userRatingsVendor.GET_ALL_REVIEWS.replace(
            ':id',
            id,
          )
        : url,
      pageSize: 5,
      page: 1,
    };
  }, [pathName, firstPathSegment, id, isVendor]);

  const { pageInfo, setPageInfo, setFuncArgs, next } =
    usePagination<RatingRequest>(getReviews, filterArgs);

  useEffect(() => {
    if (id) {
      const urlTemplate = getRatingUrlTemplate(pathName ?? '');
      if (isVendor) {
        getRatings({
          url: APIS_ENDPOINTS.vendorApiEndpoints.userRatingsVendor.GET_ALL_RATINGS.replace(
            ':id',
            id,
          ),
        });
        return;
      }
      if (urlTemplate) {
        const url = urlTemplate.replace('{id}', id);
        getRatings({ url });
      }
    }
  }, [id]);

  useEffect(() => {
    if (response.isSuccess) {
      setAttributesList(response.data.data);
    }
  }, [response]);
  const [reviewItem, setReviewItem] = useState<ReviewsResponse>();
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (responseOfReviews.isLoading) {
      dispatch(setPageLoader(true));
    }
    if (responseOfReviews.isSuccess) {
      setPageInfo(responseOfReviews.data.pageInfo);
      if (responseOfReviews.data.pageInfo?.currentPage === 1) {
        setReviewsList(responseOfReviews.data.data);
        setTotalReviews(responseOfReviews.data?.pageInfo?.totalCount);
        dispatch(setPageLoader(false));
      } else if (reviewsList && responseOfReviews.data.data) {
        setReviewsList([...reviewsList, ...responseOfReviews.data.data]);
        dispatch(setPageLoader(false));
      }
    }
    if (responseOfReviews?.isError) {
      dispatch(setPageLoader(false));
    }
  }, [responseOfReviews]);
  const handleShowRatings = (item: ReviewsResponse) => {
    setReviewItem(item);
  };
  const nextPage = (e: any) => {
    e.preventDefault();
    next();
  };
  return (
    <>
      <AssetRatingSection
        totalReviews={totalReviews}
        attributesList={attributesList}
        reviewsList={reviewsList}
        pageInfo={pageInfo}
        avgRating={avgRating}
      />
      {isVendor ? (
        reviewsList &&
        reviewsList?.length > 0 && (
          <InfiniteScroller next={next} height={'300px'}>
            <ReviewListing
              reviewsList={reviewsList}
              handleShowRatings={handleShowRatings}
            />
          </InfiniteScroller>
        )
      ) : (
        <ReviewListing
          reviewsList={reviewsList}
          handleShowRatings={handleShowRatings}
        />
      )}
      {!isVendor && reviewItem && (
        <RatingModal
          reviewItem={reviewItem as ReviewsResponse}
          show={reviewItem !== undefined}
          role={ROLES.user}
          typeOfAsset={firstPathSegment}
          setShow={(_: boolean) => setReviewItem(undefined)}
        />
      )}
      {!isVendor && pageInfo && pageInfo.currentPage < pageInfo.totalPage && (
        <div className="link-with-arrow">
          <Link
            href="#"
            onClick={(e) => {
              nextPage(e);
            }}
            title="Show all"
          >
            Show More...
          </Link>
        </div>
      )}
    </>
  );
}

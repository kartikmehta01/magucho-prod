import { ChildReview, PersonalRatings, RatingResponse } from '../types';
import { pathToRatingApiMap } from './static';

export const getTotalPersonalRatings = (data: PersonalRatings[]) => {
  return data?.reduce((acc: number, item: PersonalRatings) => {
    return (acc = acc + Number(item.value));
  }, 0);
};
export const getTotalAverageRatings = (data: RatingResponse[]) => {
  let totalCount = 0;
  let totalSum = 0;
  data?.map((item: RatingResponse) => {
    totalCount += item.count;
    totalSum += item.sum;
  });
  return totalCount ? parseFloat(`${totalSum / totalCount}`).toFixed(1) : null;
};

export const getReviewsFilterData = (
  childReviews: ChildReview[],
  filterKey: string,
) => {
  return (
    childReviews?.filter(
      (item: ChildReview) => item.reviewType === filterKey,
    ) ?? []
  );
};

export const getRatingUrlTemplate = (pathName: string) => {
  const pathParts = pathName.split('/');
  const firstPathSegment = pathParts[1];
  return pathToRatingApiMap[firstPathSegment];
};

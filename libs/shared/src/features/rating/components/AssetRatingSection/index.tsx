import { RatingResponse, ReviewsResponse } from '../../types';
import { STARDEFAULT, STARRATING } from '@/assets/images';

import AssetAttributesRating from '../AssetAttributesRating';
import CustomImage from 'elements/ImageWithPlaceholder';
import { PaginationInfo } from '@/features/pagination/types';
import { getTotalAverageRatings } from '../../constant/helper';

type AssetRatingSectionProp = {
  attributesList?: RatingResponse[];
  reviewsList?: ReviewsResponse[];
  pageInfo?: PaginationInfo;
  totalReviews: number;
  avgRating?: number;
};

export default function AssetRatingSection({
  attributesList,
  reviewsList,
  totalReviews,
  pageInfo,
}: AssetRatingSectionProp) {
  return (
    <div
      className={
        attributesList?.length || reviewsList?.length ? 'content-box' : ''
      }
    >
      {attributesList?.length ? (
        <div className="user-rating">
          {attributesList && getTotalAverageRatings(attributesList) ? (
            <CustomImage src={STARRATING} alt="Rating" width={24} height={24} />
          ) : (
            <CustomImage
              src={STARDEFAULT}
              alt="Rating"
              width={24}
              height={24}
            />
          )}
          {attributesList && getTotalAverageRatings(attributesList)}
          <div className="divider-dot">&#8226;</div>
          {totalReviews ? `${totalReviews} reviews` : 'Unrated'}
        </div>
      ) : (
        <div className="content-box border-0 pb-0">
          <div className="user-rating mb-0 justify-content-center">
            <CustomImage src={STARRATING} alt="Rating" width={24} height={24} />{' '}
            No Ratings{' '}
            {Number(pageInfo?.totalPage || 0) === 0 && ' and Reviews '}found yet
          </div>
        </div>
      )}
      <AssetAttributesRating attributesList={attributesList} />
    </div>
  );
}

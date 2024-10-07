import { Button } from '@/React-Bootstrap';
import { getReviewsFilterData } from '../../constant/helper';
import { ReviewRatingType, ReviewsResponse } from '../../types';
import ReplyButton from '../createRating/ReplyButton';
import { useMemo, useState } from 'react';

export default function VendorCommentChip({ item }: { item: ReviewsResponse }) {
  const [showReply, setShowReply] = useState<boolean>(false);
  const childReviews = useMemo(
    () => getReviewsFilterData(item?.childReviews, ReviewRatingType.COMMENT),
    [item?.childReviews],
  );
  return (
    <>
      {item && childReviews && showReply && (
        <ReplyButton
          width={'650px'}
          childReviews={childReviews}
          isViewOnly={true}
        />
      )}
      {childReviews && childReviews?.length > 0 && (
        <Button
          variant="link"
          onClick={() => {
            setShowReply(!showReply);
          }}
          className="comment-btn"
        >
          {showReply ? 'Hide' : 'Show'} Vendor Reply...
        </Button>
      )}
    </>
  );
}

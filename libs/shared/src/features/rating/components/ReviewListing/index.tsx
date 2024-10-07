import { DUMMYUSER, STARDEFAULT, STARRATING } from '@/assets/images';

import CustomImage from 'elements/ImageWithPlaceholder';
import { ReviewsResponse } from '../../types';
import VendorCommentChip from '../VendorCommentChip';
import { formatDateToCustomFormat } from '../../constant/static';
import { getTotalPersonalRatings } from '../../constant/helper';

export default function ReviewListing({
  reviewsList,
  handleShowRatings,
}: {
  reviewsList?: ReviewsResponse[];
  handleShowRatings: (item: ReviewsResponse) => void;
}) {
  return (
    reviewsList &&
    reviewsList?.length > 0 && (
      <div className="content-box">
        {reviewsList?.map((item) => {
          return (
            <div className="comment-box" key={item.id}>
              <div className="chip">
                <CustomImage
                  src={item.profilePic ?? DUMMYUSER}
                  alt="user"
                  width={48}
                  height={48}
                  className="user-image"
                />
                <div className="user-content">
                  <div
                    className="user-title"
                    onClick={() => handleShowRatings(item)}
                    style={{ cursor: 'pointer' }}
                  >
                    {item.fullName}
                  </div>
                  <div className="user-info">
                    {formatDateToCustomFormat(item.createdAt) as string}{' '}
                    {item?.ratings?.length ? (
                      <CustomImage
                        src={STARRATING}
                        alt="Rating"
                        width={14}
                        height={14}
                      />
                    ) : (
                      <CustomImage
                        src={STARDEFAULT}
                        alt="Rating"
                        width={14}
                        height={14}
                      />
                    )}
                    {item?.ratings?.length !== 0 &&
                      parseFloat(
                        `${
                          getTotalPersonalRatings(item?.ratings) /
                          item.ratings.length
                        }`,
                      ).toFixed(1)}
                  </div>
                </div>
              </div>
              <p>{item.review}</p>
              <VendorCommentChip item={item} />
            </div>
          );
        })}
      </div>
    )
  );
}

import {
  ChildReview,
  PersonalRatings,
  ReviewRatingType,
  ReviewsResponse,
} from '../../types';
import { Col, Form, Modal } from '@/React-Bootstrap';
import { useEffect, useMemo } from 'react';

import { APIS_ENDPOINTS } from 'constants/endpoints';
import { AssestTypes } from '@/types';
import AttributeStar from './attributeStar';
import LoadingSpinner from '@/components/LoadingSpinner';
import { ROLES } from '@/features/authentication/types';
import ReplyButton from '../createRating/ReplyButton';
import TextArea from '@/elements/TextArea';
import { getReviewsFilterData } from '../../constant/helper';
import { pathToMyReviewApi } from '../../constant/static';
import { useGetMyReviewsMutation } from '@/service/ratingApi';
import useResponse from 'hooks/useResponse';

interface Props {
  reviewItem: ReviewsResponse;
  show: boolean;
  typeOfAsset: string;
  refetch?: () => void;
  role: ROLES;
  setShow: (val: boolean) => void;
}

export default function RatingModal({
  reviewItem,
  show,
  role,
  setShow,
  refetch,
  typeOfAsset,
}: Props) {
  const [getMyReviews, response] = useGetMyReviewsMutation();
  const { data } = useResponse({
    response,
  });
  const url = useMemo(() => {
    return pathToMyReviewApi[typeOfAsset];
  }, [typeOfAsset]);

  const getReviews = (item: ReviewsResponse) => {
    url && getMyReviews({ url: url.replace('{id}', item?.id) });
  };

  useEffect(() => {
    if (reviewItem?.id) {
      getReviews(reviewItem);
    }
  }, [reviewItem]);

  const handleClose = () => {
    setShow(false);
  };

  const feedbackItem: ChildReview | undefined = useMemo(
    () =>
      data?.childReviews.find(
        (item: ChildReview) => item.reviewType === ReviewRatingType.FEEDBACK,
      ),
    [data?.childReviews],
  );
  return (
    <Modal
      show={show}
      onHide={handleClose}
      className="user-info-modal big-modal"
      centered
    >
      <Modal.Header closeButton onClick={handleClose}>
        <Modal.Title>Reviews And Ratings</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {response.isLoading ? (
          <LoadingSpinner extraClass="listing-spinner" />
        ) : (
          <Form className=" w-full review-rating-modal">
            <div>
              <div className="rating-attribute-bars">
                {data?.ratings?.map((item: PersonalRatings, index: number) => (
                  <Col key={index}>
                    <Form.Label>{item.label}</Form.Label>
                    <AttributeStar value={item.value} />
                  </Col>
                ))}
              </div>
            </div>

            <Form.Group
              className="mb-3"
              controlId="exampleForm.ControlTextarea1"
            >
              {feedbackItem && (
                <TextArea
                  required={false}
                  name="review"
                  label={`Feedback`}
                  type="text"
                  row={3}
                  value={feedbackItem?.review ? feedbackItem.review : ''}
                  disabled={feedbackItem?.review ? true : false}
                />
              )}
              <TextArea
                required={false}
                name="review"
                label={`Review`}
                type="text"
                row={3}
                value={data?.review ? data.review : ''}
                disabled={data?.review || role !== ROLES.user ? true : false}
              />

              {data?.review && (
                <ReplyButton
                  isViewOnly={role !== ROLES.vendor}
                  refetch={refetch}
                  closeModal={handleClose}
                  baseUrl={
                    typeOfAsset &&
                    APIS_ENDPOINTS.vendorApiEndpoints.comment.create
                      .replace(
                        ':assetType',
                        typeOfAsset === AssestTypes.EXPERIENCE
                          ? 'experiences'
                          : typeOfAsset === AssestTypes.TRAINING
                          ? 'trainings'
                          : '',
                      )
                      .replace(':id', reviewItem?.id)
                  }
                  childReviews={getReviewsFilterData(
                    data?.childReviews,
                    ReviewRatingType.COMMENT,
                  )}
                />
              )}
            </Form.Group>
          </Form>
        )}
      </Modal.Body>
      <Modal.Footer>
        {role === ROLES.vendor && !feedbackItem && (
          <p className="text-danger mt-2 p-2">No Feedback from user</p>
        )}
      </Modal.Footer>
    </Modal>
  );
}

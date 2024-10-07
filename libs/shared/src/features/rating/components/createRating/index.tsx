'use client';

import 'bootstrap/dist/css/bootstrap.min.css';

import { AttributesItem, PersonalRatings, ReviewRatingType } from '../../types';
import { Button, Col, Row } from '@/React-Bootstrap';
import {
  pathToAttributeApiMap,
  pathToBookingReviewApi,
  pathToBookingReviewApiMap,
  removeEmptyKeys,
} from '../../constant/static';
import {
  useAddReviewMutation,
  useGetMyReviewsMutation,
  useGetRatingsAttributesMutation,
} from '@/service/ratingApi';
import { useCallback, useEffect, useState } from 'react';

import { APIS_ENDPOINTS } from 'constants/endpoints';
import { AssestTypes } from '@/types';
import { CREATE_REVIEWS_AND_RATINGS } from '../../constant/validation';
import Form from 'react-bootstrap/Form';
import LoadingSpinner from '@/components/LoadingSpinner';
import Modal from 'react-bootstrap/Modal';
import ReplyButton from './ReplyButton';
import StarRating from '../ratingStars';
import TextArea from '@/elements/TextArea';
import { getReviewsFilterData } from '../../constant/helper';
import { useForm } from 'react-hook-form';
import useResponse from 'hooks/useResponse';
import { yupResolver } from '@hookform/resolvers/yup';

interface CreateRatingProp {
  isVendor?: boolean;
  typeOfAsset?: string | AssestTypes;
  bookingNumber?: string;
  bookingId?: string;
  handleClose(): void;
  show: boolean;
}

const CreateRating = ({
  typeOfAsset,
  isVendor = false,
  bookingNumber,
  bookingId,
  handleClose,
  show,
}: CreateRatingProp) => {
  const [data, setData] = useState<AttributesItem[]>([]);
  const [getRatingsAttributes, response] = useGetRatingsAttributesMutation();
  const [getMyReviews, responseOfMyReview] = useGetMyReviewsMutation();
  const [addReview, responseOfCreate] = useAddReviewMutation();
  const [prevValue, setPrevValue] = useState<any>();
  const [newAdded, setNewAdded] = useState<boolean>(false);
  const [reviewExist, setReviewExist] = useState<boolean>(false);

  const createResp = useResponse({
    response: responseOfCreate,
    ShowErrorToast: true,
    ShowSuccessToast: true,
    handleSuccessCallback: () => {
      setNewAdded && setNewAdded(true);
      handleClose();
    },
    handleErrorCallback: () => {
      handleClose();
      reset();
    },
  });
  const myReview = useResponse({
    response: responseOfMyReview,
    ShowSuccessToast: false,
  });
  const possibleAttributes = useResponse({
    response: response,
    ShowErrorToast: true,
    ShowSuccessToast: false,
  });

  const {
    register,
    setValue,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(CREATE_REVIEWS_AND_RATINGS),
    shouldFocusError: true,
  });
  const handleFormSubmit = handleSubmit((bodyData) => {
    const urlTemplate = pathToBookingReviewApiMap[typeOfAsset as string];
    const rate = bodyData.ratings.filter((item) => {
      if (item.value && item.value > 0) {
        return item;
      }
    });
    bodyData.ratings = rate;
    bodyData = removeEmptyKeys(bodyData);
    if (urlTemplate && bookingNumber && !isVendor) {
      const url = urlTemplate.replace('{id}', bookingNumber);
      addReview({
        url: url.replace('{id}', bookingNumber),
        body: bodyData,
      });
    } else if (isVendor && bookingNumber) {
      const url =
        APIS_ENDPOINTS.vendorApiEndpoints.userRatingsVendor.CREATE.replace(
          ':bookingNumber',
          bookingNumber,
        );
      addReview({ url, body: bodyData });
    }
  });

  useEffect(() => {
    const urlTemplateAttribute = pathToAttributeApiMap[typeOfAsset as string];
    if (urlTemplateAttribute && !isVendor) {
      getRatingsAttributes({ url: urlTemplateAttribute });
    }
  }, [typeOfAsset]);

  useEffect(() => {
    if (bookingId && !isVendor) {
      const urlTemplateMyReview = pathToBookingReviewApi[typeOfAsset as string];
      if (urlTemplateMyReview) {
        const url = urlTemplateMyReview.replace('{id}', bookingId);
        getMyReviews({ url });
      }
    } else if (isVendor) {
      getRatingsAttributes({
        url: APIS_ENDPOINTS.vendorApiEndpoints.userRatingsVendor.HOME,
      });
      if (bookingId) {
        const urlTemplateMyReview =
          APIS_ENDPOINTS.vendorApiEndpoints.userRatingsVendor.GET;
        const url = urlTemplateMyReview.replace('{id}', bookingId);
        getMyReviews({ url });
      }
    }
  }, [bookingId, isVendor]);

  useEffect(() => {
    if (newAdded) {
      const urlTemplateMyReview = pathToBookingReviewApi[typeOfAsset as string];
      if (!isVendor && bookingId) {
        const myReviewUrl = urlTemplateMyReview.replace('{id}', bookingId);
        getMyReviews({ url: myReviewUrl });
      } else if (bookingId && isVendor) {
        const urlTemplateMyReview =
          APIS_ENDPOINTS.vendorApiEndpoints.userRatingsVendor.GET;
        const url = urlTemplateMyReview.replace('{id}', bookingId);
        getMyReviews({ url });
      }
    }
  }, [newAdded]);

  useEffect(() => {
    if (possibleAttributes) {
      possibleAttributes?.data && setData(possibleAttributes.data);
    }
  }, [possibleAttributes]);

  useEffect(() => {
    if (myReview && myReview.data) {
      setReviewExist(true);
      const feedback = getReviewsFilterData(
        myReview.data?.childReviews,
        ReviewRatingType.FEEDBACK,
      );
      setValue('review', myReview.data?.review);
      if (feedback && feedback.length > 0) {
        setValue('feedback', feedback[0]?.review);
      }
      const tempRating = [...myReview.data.ratings];
      const rate = tempRating?.map((item: PersonalRatings) => {
        return {
          label: item.label,
          avgValue: item.value,
        };
      });
      if (!prevValue) {
        setPrevValue(rate);
      }
    }
  }, [myReview]);

  const getAttributeValue = useCallback(
    (item: AttributesItem) => {
      const exist = prevValue?.find((ele: any) => {
        if (ele.label === item.label) {
          return true;
        }
      });
      if (exist) {
        return `${exist.avgValue}`;
      }
      return '';
    },
    [prevValue],
  );

  return (
    <Modal
      show={show}
      onHide={() => {
        reset();
        handleClose();
      }}
      className="user-info-modal big-modal"
      centered
    >
      <Modal.Header closeButton>
        <Modal.Title>Reviews And Ratings</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form>
          <Row>
            {data?.length > 0 ? (
              data?.map((item, index: number) => (
                <Col md={4} key={index}>
                  <Form.Label>{item.label}</Form.Label>
                  <StarRating
                    currentElement={item}
                    errors={errors}
                    index={index}
                    setValue={setValue}
                    currentIndex={index}
                    value={getAttributeValue(item)}
                    disabled={reviewExist}
                  />
                </Col>
              ))
            ) : (
              <LoadingSpinner extraClass="listing-spinner" />
            )}
          </Row>
          <Row>
            <Col md={isVendor ? 12 : 6}>
              <TextArea
                required={false}
                name="review"
                register={register}
                label="Review"
                placeholder="Write Your Review Here"
                type="text"
                errors={errors}
                row={3}
                disabled={reviewExist}
              />
            </Col>
            <Col md={6}>
              {!isVendor && myReview.data?.childReviews && (
                <ReplyButton
                  childReviews={getReviewsFilterData(
                    myReview.data?.childReviews,
                    ReviewRatingType.COMMENT,
                  )}
                />
              )}
              {!isVendor && (
                <TextArea
                  required={false}
                  name="feedback"
                  register={register}
                  placeholder="Write Your Feedback Here ! Note :- This feedback is only for vendor it is not available for public user"
                  label="Feedback"
                  type="text"
                  // value={getReviewsFilterData(
                  //   reviewItem?.childReviews,
                  //   ReviewRatingType.COMMENT,
                  // )}
                  errors={errors}
                  row={3}
                  disabled={reviewExist}
                />
              )}
            </Col>
          </Row>
        </Form>
      </Modal.Body>
      <Modal.Footer className="pt-3">
        <Button
          variant="outline-primary"
          className="modal-btn"
          onClick={handleClose}
        >
          Cancel
        </Button>
        <Button
          className="modal-btn"
          onClick={() => {
            handleFormSubmit();
          }}
          disabled={reviewExist}
        >
          Add
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default CreateRating;

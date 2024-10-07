import { Button, Col, Row } from '@/React-Bootstrap';
import { useCallback, useState } from 'react';

import { ChildReview } from '../../types';
import ImageWithPlaceholder from '@/elements/ImageWithPlaceholder';
import { REPLY_VALIDATION } from '../../constant/validation';
import { Reply } from '@/assets/images';
import TextArea from '@/elements/TextArea';
import { generateLabel } from '@/features/Booking/constant/static';
import { useCreateCommentMutation } from '@/service/ratingApi';
import { useForm } from 'react-hook-form';
import useResponse from 'hooks/useResponse';
import { yupResolver } from '@hookform/resolvers/yup';

interface IReplyProps {
  childReviews: ChildReview[];
  baseUrl?: string;
  width?: string;
  isViewOnly?: boolean;
  refetch?: () => void;
  closeModal?: () => void;
}
const ReplyButton = ({
  childReviews,
  baseUrl,
  refetch,
  closeModal,
  width = '170px',
  isViewOnly = true,
}: IReplyProps) => {
  const [isReplying, setIsReplying] = useState<boolean>(false);

  const handleReply = useCallback(() => {
    setIsReplying(true);
  }, []);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(REPLY_VALIDATION),
    shouldFocusError: true,
  });
  const [createComment, response] = useCreateCommentMutation();
  const handleSuccessCallback = useCallback(() => {
    onClose();
    if (refetch) {
      refetch();
    }
    if (closeModal) {
      closeModal();
    }
  }, []);
  useResponse({
    response,
    ShowErrorToast: true,
    ShowSuccessToast: true,
    handleSuccessCallback: handleSuccessCallback,
  });
  const onSubmitHandler = handleSubmit((bodyData) => {
    if (baseUrl) createComment({ url: baseUrl, body: bodyData });
  });
  const onClose = useCallback(() => {
    setIsReplying(false);
    reset({});
  }, []);

  if (!childReviews?.length && !isViewOnly) {
    return (
      <>
        {!isReplying && (
          <Button
            style={{
              textDecoration: 'underline',
              color: '#1a4c8e',
            }}
            variant="link"
            className="modal-btn"
            onClick={handleReply}
          >
            Reply
            <ImageWithPlaceholder
              className="ml-1"
              height={15}
              width={15}
              src={Reply}
              alt={'reply-icon'}
            />
          </Button>
        )}
        {isReplying && (
          <>
            <TextArea
              required={false}
              name="comment"
              register={register}
              placeholder="Write Your Reply Here"
              label="Reply"
              type="text"
              errors={errors}
              row={3}
            />
            <Row style={{ float: 'right' }}>
              <Col>
                <Button className="modal-btn" onClick={onClose}>
                  Cancel
                </Button>
                <Button className="modal-btn" onClick={onSubmitHandler}>
                  Reply
                </Button>
              </Col>
            </Row>
          </>
        )}
      </>
    );
  }
  return (
    childReviews?.length > 0 && (
      <div className="reply-container">
        <div className="reply-box">
          <div className="reply-header">
            <span>{childReviews[0]?.fullName}</span>
            <span className="reply-date">
              {generateLabel(childReviews[0]?.createdAt)}
            </span>
          </div>
          <div
            className="reply-content mt-3"
            style={{ wordWrap: 'break-word' }}
          >
            {childReviews[0]?.review}
          </div>
        </div>
      </div>
    )
  );
};

export default ReplyButton;

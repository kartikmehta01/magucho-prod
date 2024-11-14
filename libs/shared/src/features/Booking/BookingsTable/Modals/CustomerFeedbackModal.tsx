import { ActionType, ImageUpload, UploadCategory } from '@/types';
import { memo, useCallback, useState } from 'react';
import { Button, Modal, Form } from '@/React-Bootstrap';
import useResponse from 'hooks/useResponse';
import { useSubmitProductExperienceFeedbackMutation } from '@/service/bookingApi';
import UploadImagesWithoutRepeter from '@/components/UploadImages/WithoutRepeter';
import TextArea from '@/elements/TextArea';
import EmptyStarIcon from '@/assets/images/vendor/feedback_start_empty.svg';
import RatedStarIcon from '@/assets/images/vendor/feedback_start_rated.svg';
import Image from 'next/image';
import './Feedback.scss';
import Input from '@/elements/Input';

type CustomerFeedbackModalProps = {
  show: boolean;
  onHide: () => void;
  bookingId: string;
  updateRefetch?: (val: boolean) => void;
  isCompleted: boolean;
};

interface FormData {
  remarks: string;
  individualFeedback: {
    question: string;
    rating: number;
  }[];
  questions: {
    question: string;
    answer: string;
  }[];
  images: ImageUpload[];
}

const CustomerFeedbackModal = memo(({ show, onHide, bookingId, updateRefetch, isCompleted }: CustomerFeedbackModalProps) => {
  const [submitFeedback, response] = useSubmitProductExperienceFeedbackMutation();
  const [formData, setFormData] = useState<FormData>({
    remarks: '',
    individualFeedback: [
      { question: "How was the car?", rating: 0 },
      { question: "How was the drive experience?", rating: 0 },
      { question: "Please rate the drive manager", rating: 0 },
      { question: "How was the performance of the car?", rating: 0 },
      { question: "How were the comfort and amenities?", rating: 0 },
      { question: "How was the design?", rating: 0 },
      { question: "How was the technology?", rating: 0 },
      { question: "How were the features?", rating: 0 },
      { question: "Would you consider buying this car?", rating: 0 },
      { question: "How accurate was the price estimate?", rating: 0 }
    ],
    questions: [
       { question: "Can you Guess the price of the car?", answer: '' }
    ],
    images: []
  });

  useResponse({
    response: response,
    ShowErrorToast: true,
    ShowSuccessToast: true,
    handleSuccessCallback: () => {
      onHide();
      updateRefetch?.(true);
    },
  });

  const handleSubmit = useCallback(() => {
    // Convert images to customerMedia format before submission
    const images = formData.images.map(image => ({
      assetId: image.id || '',
      uploadUrl: image.publicUrl
    }));

    submitFeedback({
      bookingId,
      remarks: formData.remarks,
      individualFeedback: formData.individualFeedback,
      questions: formData.questions.map(question => ({ question: question.question, answer: question.answer })),
      images,
      videos: null,
    });
  }, [formData, bookingId, submitFeedback, isCompleted]);

  const handleRatingChange = useCallback((questionIndex: number, rating: number) => {
    setFormData(prev => ({
      ...prev,
      individualFeedback: prev.individualFeedback.map((feedback, index) => 
        index === questionIndex ? { ...feedback, rating } : feedback
      )
    }));
  }, []);

  const handleRemarksChange = useCallback((value: string) => {
    setFormData(prev => ({
      ...prev,
      remarks: value
    }));
  }, []);

  const handleQuestionAnswerChange = useCallback((questionIndex: number, value: string) => {
    setFormData(prev => ({
      ...prev,
      questions: prev.questions.map((question, index) => 
        index === questionIndex ? { ...question, answer: value } : question
      )
    }));
  }, []);

  const addUpdateImageData = useCallback((item: ImageUpload) => {
    setFormData(prev => {
      let updatedImages = [...(prev.images || [])];
      
      if (item.actionType === ActionType.DELETE && !item.id) {
        updatedImages = updatedImages.filter(
          (image) => image.publicUrl !== item.publicUrl
        );
      } else if (
        item.actionType === ActionType.DELETE ||
        item.actionType === ActionType.UPDATE
      ) {
        updatedImages = updatedImages.map((image) => {
          if (image.id === item.id) {
            return { ...item, actionType: item.actionType };
          }
          return image;
        });
      } else {
        // Add or update image
        const existingIndex = updatedImages.findIndex(
          (img) => img.id === item.id || img.publicUrl === item.publicUrl
        );
        if (existingIndex >= 0) {
          updatedImages[existingIndex] = item;
        } else {
          updatedImages.push(item);
        }
      }

      return {
        ...prev,
        images: updatedImages
      };
    });
  }, []);

  const deleteImageData = useCallback((item: ImageUpload) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter(img => 
        img.id ? img.id !== item.id : img.publicUrl !== item.publicUrl
      )
    }));
  }, []);

  return (
    <Modal
      show={show}
      onHide={onHide}
      centered
      className="feedback-modal"
    >
      <Modal.Header closeButton>
        <Modal.Title>User feedback</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form>
          {formData.individualFeedback.map((feedback, index) => (
            <Form.Group key={index} className="form-group mb-4" controlId={`rating-${index}`}>
              <Form.Label>{feedback.question}</Form.Label>
              <div className="star-rating">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    className="star-btn"
                    onClick={() => handleRatingChange(index, star)}
                  >
                    <Image
                      src={feedback.rating >= star ? RatedStarIcon : EmptyStarIcon}
                      alt={`Star ${star}`}
                      width={32}
                      height={32}
                    />
                  </button>
                ))}
              </div>
            </Form.Group>
          ))}

          {formData.questions.map((question, index) => (
            <Form.Group key={index} className="form-group mb-4" controlId={`question-${index}`}>
              <Form.Label>{question.question}</Form.Label>
              <Input
                type="text"
                required={false}
                name="remarks"
                placeholder="Type here..."
                defaultValue={question.answer}
                onChange={(e) => handleQuestionAnswerChange(index, e.toString())}
              />
            </Form.Group>
          ))}

          <Form.Group className="form-group" controlId="remarks">
            <TextArea
              type="text"
              row={3}
              required={false}
              name="remarks"
              label="Remarks from the customer"
              placeholder="Type here..."
              value={formData.remarks}
              onChange={handleRemarksChange}
            />
          </Form.Group>

          <UploadImagesWithoutRepeter
            title="Photos & videos from the customer"
            required={false}
            multiple={true}
            errors={{}}
            listOfImages={formData.images}
            addUpdateImageData={addUpdateImageData}
            deleteImageData={deleteImageData}
            UploadCategory={UploadCategory.CUSTOMER_FEEDBACK}
          />
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <Button
          className="modal-btn"
          variant="primary"
          onClick={handleSubmit}
          disabled={response.isLoading}
        >
          {response.isLoading ? 'Saving...' : 'Save'}
        </Button>
      </Modal.Footer>
    </Modal>
  );
});

export default CustomerFeedbackModal;

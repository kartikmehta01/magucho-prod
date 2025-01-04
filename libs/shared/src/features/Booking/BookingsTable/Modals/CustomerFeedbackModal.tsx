import { memo, useCallback, useState } from 'react';
import { Button, Modal } from '@/React-Bootstrap';
import useResponse from 'hooks/useResponse';
import { useSubmitProductExperienceFeedbackMutation } from '@/service/bookingApi';

type CustomerFeedbackModalProps = {
  show: boolean;
  onHide: () => void;
  bookingId: string;
  updateRefetch?: (val: boolean) => void;
  isCompleted: boolean;
};

interface FormData {
  remarks: string;
}

const CustomerFeedbackModal = memo(({ show, onHide, bookingId, updateRefetch, isCompleted }: CustomerFeedbackModalProps) => {
  const [submitFeedback, response] = useSubmitProductExperienceFeedbackMutation();
  const [formData, setFormData] = useState<FormData>({
    remarks: '',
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

    submitFeedback({
      bookingId,
      remarks: formData.remarks,
      individualFeedback: [],
      questions: [],
      images: [],
      videos: null,
    });
  }, [formData, bookingId, submitFeedback, isCompleted]);

  const handleRemarksChange = useCallback((value: string) => {
    setFormData(prev => ({
      ...prev,
      remarks: value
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
        <Modal.Title>Confirmation</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <p>Are you sure you want to submit the feedback?</p>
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

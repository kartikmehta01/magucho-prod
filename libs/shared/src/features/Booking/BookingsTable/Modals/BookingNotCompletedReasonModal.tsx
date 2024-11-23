import { Button, Modal, Form } from '@/React-Bootstrap';
import { memo, useCallback, useState } from 'react';
import useResponse from 'hooks/useResponse';
import TextArea from '@/elements/TextArea';
import { useCancelProductExperienceFeedbackMutation } from '@/service/bookingApi';


type BookingNotCompletedReasonModalProps = {
  show: boolean;
  onHide: () => void;
  bookingId: string;
  updateRefetch?: (val: boolean) => void;
};

type ReasonOption = {
  value: string;
  label: string;
};

const reasonOptions: ReasonOption[] = [
  { value: 'CUSTOMER_REFUSED', label: 'Customer refused to take the ride' },
  { value: 'NO_SHOW', label: 'Customer didn\'t show up' },
  { value: 'VEHICLE_UNAVAILABLE', label: 'Vehicle unavailable at the dealership' },
  { value: 'RESCHEDULE_REQUESTED', label: 'Customer requested to reschedule' },
  { value: 'OTHER', label: 'Other' }
];

const BookingNotCompletedReasonModal = memo(({ 
  show, 
  onHide, 
  bookingId, 
  updateRefetch 
}: BookingNotCompletedReasonModalProps) => {
  const [cancelBooking, response] = useCancelProductExperienceFeedbackMutation();
  const [formData, setFormData] = useState({
    reason: '',
    comments: ''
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
    if (!formData.reason) return;

    cancelBooking({
      bookingId: bookingId,
      remarks: formData.comments,
      reason: formData.reason,
    });
  }, [formData, bookingId, cancelBooking]);

  const handleReasonChange = useCallback((e: React.ChangeEvent<HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      reason: e.target.value
    }));
  }, []);

  const handleCommentsChange = useCallback((value: string) => {
    setFormData(prev => ({
      ...prev,
      comments: value
    }));
  }, []);

  return (
    <Modal
      show={show}
      onHide={onHide}
      centered
      className="booking-reason-modal"
    >
      <Modal.Header closeButton>
        <Modal.Title>Please share the reason for ride incompletion</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form>
          <Form.Group className="form-group mb-4" controlId="reason">
            <Form.Label>Select the reason</Form.Label>
            <span className="text-danger">*</span>
            <Form.Select
              className="form-control"
              name="reason"
              value={formData.reason}
              onChange={handleReasonChange}
              required
            >
              <option value="">Select reason</option>
              {reasonOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </Form.Select>
          </Form.Group>

          <Form.Group className="form-group" controlId="comments">
            <TextArea
              type="text"
              row={3}
              name="comments"
              label="Additional Comments"
              placeholder="Add any additional comments..."
              value={formData.comments}
              onChange={handleCommentsChange}
              required={false}
            />
          </Form.Group>
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <Button
          className="modal-btn"
          variant="secondary"
          onClick={onHide}
        >
          Cancel
        </Button>
        <Button
          className="modal-btn"
          variant="primary"
          onClick={handleSubmit}
          disabled={response.isLoading || !formData.reason}
        >
          {response.isLoading ? 'Saving...' : 'Save'}
        </Button>
      </Modal.Footer>
    </Modal>
  );
});

export default BookingNotCompletedReasonModal;

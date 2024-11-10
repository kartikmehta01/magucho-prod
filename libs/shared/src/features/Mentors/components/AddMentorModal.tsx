import { Button, Modal, Form } from '@/React-Bootstrap';
import { memo, useCallback, useState } from 'react';
import useResponse from 'hooks/useResponse';
import Input from '@/elements/Input';
import { useCreateMentorMutation } from '@/service/mentorApi';

type AddMentorModalProps = {
  show: boolean;
  onHide: () => void;
  updateRefetch?: (val: boolean) => void;
};

const AddMentorModal = memo(({ show, onHide, updateRefetch }: AddMentorModalProps) => {
  const [addMentor, response] = useCreateMentorMutation();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    dealership: ''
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
    addMentor(formData);
  }, [formData, addMentor]);

  const handleChange = useCallback((value: string | number | Date, name?: string) => {
    setFormData(prev => ({
      ...prev,
      [name || '']: value
    }));
  }, []);

  const handleSelectChange = useCallback((e: React.ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  }, []);

  return (
    <Modal
      show={show}
      onHide={onHide}
      centered
      className="mentor-modal"
    >
      <Modal.Header closeButton>
        <Modal.Title>Add Mentor</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form>
          <Form.Group className="form-group" controlId="mentorName">
            <Form.Label>Name</Form.Label>
            <span className="text-danger">*</span>
            <Input
              type="text"
              name="name"
              placeholder="Enter mentor name"
              defaultValue={formData.name}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <Form.Group className="form-group" controlId="mentorPhone">
            <Form.Label>Phone</Form.Label>
            <span className="text-danger">*</span>
            <Input
              type="tel"
              name="phone"
              placeholder="Enter mentor phone number"
              defaultValue={formData.phone}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <Form.Group className="form-group" controlId="mentorCenter">
            <Form.Label>Experience Center</Form.Label>
            <span className="text-danger">*</span>
            <Form.Select
              className="form-control"
              name="dealership"
              defaultValue={formData.dealership}
              onChange={handleSelectChange}
              required
            >
              <option value="">Select experience center</option>
              <option value="HSR Layout">HSR Layout</option>
            </Form.Select>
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
          disabled={response.isLoading}
        >
          {response.isLoading ? 'Adding...' : 'Confirm'}
        </Button>
      </Modal.Footer>
    </Modal>
  );
});

export default AddMentorModal; 
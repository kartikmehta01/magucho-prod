import { Button, Modal, Form } from '@/React-Bootstrap';
import { memo, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import useResponse from 'hooks/useResponse';
import Input from '@/elements/Input';
import { useCreateMentorMutation, useUpdateMentorMutation } from '@/service/mentorApi';
import { MentorResp } from '../types/index';

type AddMentorModalProps = {
  show: boolean;
  onHide: () => void;
  updateRefetch?: (val: boolean) => void;
  mentor?: MentorResp | null;
};

const validationSchema = yup.object().shape({
  firstName: yup.string().required('First name is required'),
  lastName: yup.string(),
  contactNumber: yup.string().required('Phone number is required'),
  email: yup.string().email('Invalid email').when('$isEdit', {
    is: true,
    then: (schema) => schema.notRequired(),
    otherwise: (schema) => schema.required('Email is required'),
  }),
});

const AddMentorModal = memo(({ show, onHide, updateRefetch, mentor }: AddMentorModalProps) => {
  const [addMentor, addResponse] = useCreateMentorMutation();
  const [updateMentor, updateResponse] = useUpdateMentorMutation();

  const response = mentor ? updateResponse : addResponse;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm({
    resolver: yupResolver(validationSchema),
    context: { isEdit: !!mentor },
    defaultValues: {
      firstName: mentor?.fullName?.split(' ')[0] || '',
      lastName: mentor?.fullName?.split(' ')[1] || '',
      contactNumber: mentor?.phoneNumber || '',
      email: mentor?.email || ''
    }
  });

  useEffect(() => {
    if (mentor) {
      reset({
        firstName: mentor.fullName?.split(' ')[0] || '',
        lastName: mentor.fullName?.split(' ')[1] || '',
        contactNumber: mentor.phoneNumber || '',
        email: mentor.email || ''
      });
    }
  }, [mentor, reset]);

  useResponse({
    response: response,
    ShowErrorToast: true,
    ShowSuccessToast: true,
    handleSuccessCallback: () => {
      onHide();
      updateRefetch?.(true);
      reset();
    },
  });

  const onSubmit = handleSubmit((data) => {
    if (mentor) {
      const { email, ...updateData } = data;
      updateMentor({ id: mentor.id, mentor: updateData });
    } else {
      addMentor(data);
    }
  });

  return (
    <Modal
      show={show}
      onHide={onHide}
      centered
      className="mentor-modal"
    >
      <Modal.Header closeButton>
        <Modal.Title>{mentor ? 'Edit Mentor' : 'Add Mentor'}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form>
          <Form.Group className="form-group" controlId="mentorName">
            <Form.Label>Name</Form.Label>
            <span className="text-danger">*</span>
            <Input
              type="text"
              name="firstName"
              placeholder="Enter mentor name"
              register={register}
              errors={errors}
              required
            />
          </Form.Group>

          <Form.Group className="form-group" controlId="mentorLastName">
            <Form.Label>Last Name</Form.Label>
            <Input
              required
              type="text"
              name="lastName"
              placeholder="Enter mentor last name"
              register={register}
              errors={errors}
            />
          </Form.Group>

          <Form.Group className="form-group" controlId="mentorPhone">
            <Form.Label>Phone</Form.Label>
            <span className="text-danger">*</span>
            <Input
              type="tel"
              name="contactNumber"
              placeholder="Enter mentor phone number"
              register={register}
              errors={errors}
              required
            />
          </Form.Group>

          {!mentor && (
            <Form.Group className="form-group" controlId="mentorEmail">
              <Form.Label>Email</Form.Label>
              <span className="text-danger">*</span>
              <Input
                type="email"
                name="email"
                placeholder="Enter mentor email"
                register={register}
                errors={errors}
                required
              />
            </Form.Group>
          )}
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
          onClick={onSubmit}
          disabled={response.isLoading}
        >
          {response.isLoading ? 'Adding...' : 'Confirm'}
        </Button>
      </Modal.Footer>
    </Modal>
  );
});

export default AddMentorModal; 
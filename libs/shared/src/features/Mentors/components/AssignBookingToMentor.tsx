import { Button, Modal, Form } from '@/React-Bootstrap';
import { memo, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import useResponse from 'hooks/useResponse';
import Select, { OptionsProps } from '@/elements/Select';
import { useAssignBookingToMentorMutation } from '@/service/bookingApi';
import { useGetMentorsMutation } from '@/service/mentorApi';

type AssignBookingToMentorProps = {
  show: boolean;
  onHide: () => void;
  updateRefetch?: (val: boolean) => void;
};

const validationSchema = yup.object().shape({
  experienceId: yup.string().required('Experience is required'),
  mentorId: yup.string().required('Assignee is required'),
  bookingId: yup.string().required('Booking ID is required'),
});

const AssignBookingToMentor = memo(({ show, onHide, updateRefetch }: AssignBookingToMentorProps) => {
  const [assignBooking, response] = useAssignBookingToMentorMutation();
  const [getMentors, { data: mentors }] = useGetMentorsMutation();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm({
    resolver: yupResolver(validationSchema),
  });

  useResponse({
    response,
    ShowErrorToast: true,
    ShowSuccessToast: true,
    handleSuccessCallback: () => {
      onHide();
      updateRefetch?.(true);
      reset();
    },
  });

  useEffect(() => {
    getMentors({
      page: 1,
      limit: 100,
    });
  }, []);

  const onSubmit = handleSubmit((data) => {
    assignBooking(data);
  });

  return (
    <Modal
      show={show}
      onHide={onHide}
      centered
      className="assign-booking-modal"
    >
      <Modal.Header closeButton>
        <Modal.Title>Assign a booking</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form>
          <Form.Group className="form-group" controlId="experience">
            <Select
              name="experienceId"
              label="Experience"
              register={register}
              errors={errors}
              required
              options={[
                { value: 'BE.05', label: 'BE.05 Test drive experience' }
                // Add more options as needed
              ]}
            />
          </Form.Group>

          <Form.Group className="form-group" controlId="assignee">
            <Select
              name="mentorId"
              label="Assignee"
              register={register}
              errors={errors}
              required
              options={mentors?.data?.map((mentor: any) => ({
                value: mentor.id,
                label: mentor.name,
              })) || []}
            />
          </Form.Group>

          <Form.Group className="form-group" controlId="bookingId">
            <Select
              name="bookingId"
              label="Booking"
              register={register}
              errors={errors}
              required
              options={[
                { value: '1', label: 'Booking 1' },
                // Add booking options here
              ]}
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
          onClick={onSubmit}
          disabled={response.isLoading}
        >
          {response.isLoading ? 'Assigning...' : 'Confirm'}
        </Button>
      </Modal.Footer>
    </Modal>
  );
});

export default AssignBookingToMentor;

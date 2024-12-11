import React, { memo, useCallback, useEffect, useState } from 'react';
import { Modal, Button, Form } from 'react-bootstrap';
import Select from 'react-select';
// import './AssignMentorModal.scss';
import { BookedAssetResp } from '../../types';
import { useGetMentorsMutation } from '@/service/mentorApi';
import { useAssignBookingToMentorMutation } from '@/service/bookingApi';
import { MentorResp } from '../../../Mentors/types/index';

type AssignMentorModalProps = {
  show: boolean;
  onHide: () => void;
  booking: BookedAssetResp;
  updateRefetch: () => void;
};

const AssignMentorModal = memo(({ show, onHide, booking, updateRefetch }: AssignMentorModalProps) => {
  const [selectedMentor, setSelectedMentor] = useState<{value: string, label: string} | null>(null);

  const [getMentors, { data, isLoading, error }] = useGetMentorsMutation();

  const [assignBooking, response] = useAssignBookingToMentorMutation();

  useEffect(() => {
    getMentors({
      page: 1,
      limit: 1000
    }).then((response) => {
      if ('data' in response) {
        const mentors = response.data?.data;
        const selectedMentor = mentors?.find((mentor: MentorResp) => mentor.id === booking.assignedMentorId);
        setSelectedMentor({value: selectedMentor?.id || '', label: selectedMentor?.fullName || ''});
        console.log('Mentors response:', response.data?.data);
      }
    }).catch((err) => {
      console.error('Error fetching mentors:', err);
    });
  }, [getMentors]);

  const handleSelectChange = useCallback((selectedOption: any) => {
    // console.log('Selected mentor:', selectedOption);
    setSelectedMentor({value: selectedOption.value, label: selectedOption.label});
  }, []);

  const mentors = data?.data || [];

  const handleConfirm = useCallback(() => {
    // console.log('Selected mentor:', selectedMentor);
    if (selectedMentor) {
      assignBooking({
        bookingId: booking.bookingNumber,
        mentorId: selectedMentor.value
      }).then((response) => {
        if ('data' in response) {
          console.log('Assign mentor response:', response.data?.data);
        }
        updateRefetch();
      }).catch((err) => {
        console.error('Error assigning mentor:', err);
      });
      onHide();
    }
  }, [selectedMentor, onHide, updateRefetch]);

  return (
    <Modal
      show={show}
      onHide={onHide}
      centered
      className="assign-mentor-modal"
    >
      <Modal.Header closeButton>
        <Modal.Title>Assign Mentor</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form>
          <Form.Group controlId="mentor-select">
            <Form.Label>Select a Mentor</Form.Label>
            <Select
              options={mentors.map((mentor) => ({
                value: mentor.id,
                label: mentor.fullName,
              }))}
              value={
                selectedMentor
                  ? selectedMentor
                  : null
              }
              onChange={handleSelectChange}
              placeholder="Select a mentor..."
            />
          </Form.Group>
          {booking.assignedMentorId && (
            <p className="existing-mentor" style={{ marginTop: '10px' }}>
              Current mentor: <strong>{
                mentors.find((mentor: MentorResp) => mentor.id === booking.assignedMentorId)?.fullName
              }</strong>
            </p>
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
          onClick={handleConfirm}
          disabled={!selectedMentor}
        >
          Confirm
        </Button>
      </Modal.Footer>
    </Modal>
  );
});

export default AssignMentorModal;
import { Button, Modal, Dropdown } from '@/React-Bootstrap';
import { MentorResp } from '../types/index';
import { useDeleteMentorMutation } from '../../../store/apiServices/mentorApi';
import { useState } from 'react';
// import { ThreeDotsVertical } from '@/assets/images/icons';
import ConfirmationModal from '@/components/ConfirmationModal';

interface MentorActionMenuProps {
  mentor: MentorResp;
  onEdit: (mentor: MentorResp) => void;
}

export const MentorActionMenu = ({ mentor, onEdit }: MentorActionMenuProps) => {
  const [deleteMentor] = useDeleteMentorMutation();
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const handleEdit = () => {
    if (onEdit) {
      onEdit(mentor);
    }
  };

  const handleDelete = async () => {
    try {
      await deleteMentor(mentor.id);
      setShowDeleteModal(false);
      // Success toast can be added here
    } catch (error) {
      // Error toast can be added here
      console.error('Failed to delete mentor:', error);
    }
  };

  return (
    <>
      <Dropdown align="end">
        <Dropdown.Toggle 
          variant="link" 
          className="btn-no-arrow p-0"
          id={`mentor-action-${mentor.id}`}
        >
          {/* <ThreeDotsVertical /> */}
        </Dropdown.Toggle>

        <Dropdown.Menu>
          <Dropdown.Item onClick={handleEdit}>
            Edit
          </Dropdown.Item>
          <Dropdown.Item 
            onClick={() => setShowDeleteModal(true)}
            className="text-danger"
          >
            Delete
          </Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown>

      <ConfirmationModal
        open={showDeleteModal}
        title="Delete Mentor"
        content="Are you sure you want to delete this mentor? This action cannot be undone."
        onClose={() => setShowDeleteModal(false)}
        onYes={handleDelete}
        YesButtonText="Delete"
        NoButtonText="Cancel"
      />
    </>
  );
};
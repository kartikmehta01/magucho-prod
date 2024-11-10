import { Button, Modal } from '@/React-Bootstrap';
import { IMentorResp } from '../types/index';
import { useDeleteMentorMutation } from '../../../store/apiServices/mentorApi';

interface MentorActionMenuProps {
  mentor: IMentorResp;
  onEdit: () => void;
}

// Create a new ActionMenu component for this specific use case
const ActionMenu = ({ items }: { items: { label: string; onClick: () => void }[] }) => {
  return (
    <Modal.Body>
      <div className="sidebar">
        <ul className="list-unstyled">
          {items.map((item, index) => (
            <li key={index} className="list-item">
              <Button variant="link" onClick={item.onClick}>
                {item.label}
              </Button>
            </li>
          ))}
        </ul>
      </div>
    </Modal.Body>
  );
};

export const MentorActionMenu = ({ mentor, onEdit }: MentorActionMenuProps) => {
  const [deleteMentor] = useDeleteMentorMutation();

  const handleEdit = () => {
    if (onEdit) {
      onEdit();
    }
  };

  const handleDelete = async () => {
    try {
      await deleteMentor(mentor.id);
      // Success toast can be added here
    } catch (error) {
      // Error toast can be added here
      console.error('Failed to delete mentor:', error);
    }
  };

  const actions = [
    {
      label: 'Edit',
      onClick: handleEdit,
    },
    {
      label: 'Delete',
      onClick: handleDelete,
    },
  ];

  return <ActionMenu items={actions} />;
};
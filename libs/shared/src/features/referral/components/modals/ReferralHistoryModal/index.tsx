import { Modal } from '@/React-Bootstrap';
import ReferralHistoryTable from '@/features/ReferralHistoryTable.tsx';

interface ViewHistoryModalProps {
  readonly open: boolean;
  readonly title: string;
  onClose?: () => void;
  id?: string;
}
const ReferralHistoryModal: React.FC<ViewHistoryModalProps> = ({
  open,
  title,
  id,
  onClose,
}: ViewHistoryModalProps) => {
  return (
    <Modal
      className="referral-history-modal-wrapper"
      show={open}
      onHide={onClose}
    >
      <Modal.Header closeButton>
        <Modal.Title className="mb-0">{title}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <ReferralHistoryTable id={id} />
      </Modal.Body>
    </Modal>
  );
};

export default ReferralHistoryModal;

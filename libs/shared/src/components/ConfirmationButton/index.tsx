import { Button, Modal } from '@/React-Bootstrap';

import ImageWithPlaceholder from '@/elements/ImageWithPlaceholder';

const ConfirmationButton = ({
  icon,
  onYes,
  onClose,
  disabled,
  title,
  content,
  onNoClick,
  open,
  onClick,
}: {
  icon: string;
  title: string;
  content: string;
  onYes: () => void;
  onClose: () => void;
  onNoClick?: () => void;
  onClick: () => void;
  disabled?: boolean;
  open: boolean;
}) => {
  return (
    <>
      <span onClick={onClick} className={'btn alternate-btn'}>
        <ImageWithPlaceholder
          src={icon ?? ''}
          height={20}
          width={20}
          alt={title}
        />
      </span>

      <Modal show={open} onHide={onClose}>
        <Modal.Header>
          <Modal.Title className="mb-0">{title}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p>{content}</p>
        </Modal.Body>
        <Modal.Footer>
          <Button
            variant="outline-primary"
            className="modal-btn me-3"
            onClick={onNoClick ? onNoClick : onClose}
          >
            No
          </Button>
          <Button className="modal-btn" disabled={disabled} onClick={onYes}>
            Yes
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default ConfirmationButton;

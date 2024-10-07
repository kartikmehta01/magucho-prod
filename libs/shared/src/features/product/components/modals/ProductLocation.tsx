import { Modal } from '@/React-Bootstrap';
import ServiceLocations from '@/components/ServiceLocations';

export default function ProductLocation({
  show,
  handleClose,
}: {
  show: boolean;
  handleClose: () => void;
}) {
  return (
    <>
      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title className='mb-0'>Select Location First</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <ServiceLocations handleClose={handleClose} />
        </Modal.Body>
      </Modal>
    </>
  );
}

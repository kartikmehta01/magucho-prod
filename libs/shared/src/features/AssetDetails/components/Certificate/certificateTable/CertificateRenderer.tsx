import { useEffect, useState } from 'react';

import Certificate from '@/components/Certificate';
import { CertificateItemType } from '@/features/experience/types';
import ImageWithPlaceholder from '@/elements/ImageWithPlaceholder';
import LoadingSpinner from '@/components/LoadingSpinner';
import { Modal } from 'react-bootstrap';
import { VIEW } from '@/assets/images';
import { useGetCertificateByIdMutation } from '@/service/certificateApi';

const CertificateRenderer = ({
  id,
  userName,
}: {
  id?: string;
  userName?: string;
}) => {
  const [certificateItem, setCertificateItem] = useState<CertificateItemType>();
  const [getCertificate, response] = useGetCertificateByIdMutation();
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  useEffect(() => {
    if (id && show) getCertificate(id);
  }, [id, show]);

  useEffect(() => {
    if (response.isSuccess) {
      setCertificateItem(response.data.data);
    }
  }, [response]);

  return (
    <div>
      <ImageWithPlaceholder
        src={VIEW}
        alt="View"
        width={24}
        height={24}
        className="action-btn"
        onClick={handleShow}
      />
      <Modal
        className="certficate-preview-modal-wrapper"
        show={show}
        onHide={handleClose}
      >
        <Modal.Header closeButton>{`${userName} Certificate`}</Modal.Header>
        <Modal.Body>
          {response.isLoading ? (
            <LoadingSpinner extraClass="listing-spinner" />
          ) : certificateItem ? (
            <Certificate
              error={false}
              isQueryParam={false}
              html={certificateItem?.certificate}
              isDownloadable={certificateItem?.isDownloadable}
              isPublic={certificateItem?.isPublic}
            />
          ) : (
            ''
          )}
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default CertificateRenderer;

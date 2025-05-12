import { AssestTypes, ImageUpload, ModalName, UploadCategory } from '@/types';
import { Dispatch, SetStateAction, useEffect, useState } from 'react';
import {
  useAddLogosCertificateMutation,
  useRemoveLogosCertificateMutation,
} from '@/service/certificateApi';

import CertificateHtml from './CertificateHtml';
import ImageCropper from '@/components/ImageCropper';
import { Modal } from '@/React-Bootstrap';
import { VENDOR_MODAL_CONTENT } from 'constants/static';
import { showToast } from '@/toast';
import useResponse from 'hooks/useResponse';

interface PreviewModalProps {
  open: boolean;
  handleCloseModal: () => void;
  showModal: string;
  assetName: string;
  companyName: string;
  setShowModal: (val: string | ModalName) => void;
  setRefetch: Dispatch<SetStateAction<boolean>>;
  setListOfLogos: Dispatch<SetStateAction<ImageUpload[] | undefined>>;
  assetId?: string;
  assetType?: AssestTypes;
  listOfLogos?: ImageUpload[];
}

const PreviewModal = ({
  open,
  handleCloseModal,
  setShowModal,
  setListOfLogos,
  assetId,
  companyName,
  setRefetch,
  listOfLogos,
  assetType,
  showModal,
  assetName,
}: PreviewModalProps) => {
  const [addLogo, responseAdd] = useAddLogosCertificateMutation();
  const [previousPreview, setPreviousPreview] = useState<string>('');
  const [removeLogo, responseRemove] = useRemoveLogosCertificateMutation();
  const handleAddLogo = (item: ImageUpload) => {
    if (item && assetId && assetType) {
      const { groupTag, actionType, preview, ...logo } = item;
      setPreviousPreview(preview ?? '');
      const body = {
        assetId: assetId,
        assetType: assetType,
        name: item.fileName,
        logo: logo,
      };
      addLogo(body);
    }
  };
  const handleAdd = () => {
    setShowModal(ModalName.CERTIFICATE_UPLOAD_IMAGE_MODAL);
  };
  const handleDelete = (id?: string) => {
    const filteredData = listOfLogos?.filter((item: ImageUpload) => {
      return item?.id !== id;
    });
    setListOfLogos(filteredData);
    if (id)
      removeLogo({
        certificateOptionId: id as string,
        type: assetType as string,
      });
  };
  useResponse({
    response: responseAdd,
    ShowErrorToast: true,
    handleSuccessCallback: () => setRefetch(true),
  });
  useResponse({
    response: responseRemove,
    ShowErrorToast: true,
    handleSuccessCallback: () => setRefetch(true),
    handleErrorCallback: () => setRefetch(true),
  });
  return (
    <Modal
      show={open}
      onHide={
        showModal === ModalName.CERTIFICATE_UPLOAD_IMAGE_MODAL
          ? () => setShowModal(ModalName.CERTIFICATE_MODAL)
          : handleCloseModal
      }
      size="lg"
      className={`${
        showModal === ModalName.CERTIFICATE_MODAL
          ? 'certficate-preview-modal-wrapper'
          : ''
      }`}
    >
      <Modal.Header closeButton>
        <Modal.Title className="mb-0">
          {showModal === ModalName.CERTIFICATE_MODAL
            ? VENDOR_MODAL_CONTENT.CERTIFICATE_MODAL.PREVIEW
            : VENDOR_MODAL_CONTENT.CERTIFICATE_MODAL.IMAGE_UPLOAD}
        </Modal.Title>
      </Modal.Header>

      <Modal.Body>
        {showModal === ModalName.CERTIFICATE_MODAL && (
          <CertificateHtml
            handleAdd={handleAdd}
            handleDelete={handleDelete}
            listOfLogos={listOfLogos}
            previousPreview={previousPreview}
            assetId={assetId}
            assetName={assetName}
            companyName={companyName}
            assetType={assetType}
          />
        )}
        {showModal === ModalName.CERTIFICATE_UPLOAD_IMAGE_MODAL && (
          <ImageCropper
            hideAlt={true}
            hideIsPrimary={true}
            setImagePath={handleAddLogo}
            showModal={setShowModal}
            UploadCategory={UploadCategory.CERTIFICATE_LOGO}
            isFirstImage={true}
          />
        )}
      </Modal.Body>
    </Modal>
  );
};

export default PreviewModal;

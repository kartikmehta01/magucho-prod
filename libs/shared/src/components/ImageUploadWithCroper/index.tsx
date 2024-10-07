'use client';

import 'cropperjs/dist/cropper.css';
import '@/assets/style/imageUploadModal.scss';

import { ImageUpload, UploadCategory } from '@/types';

import ImageCropper from '../ImageCropper';
import { Modal } from '@/React-Bootstrap';

export type ImageUploadWithCroperTypes = {
  show: boolean;
  isDefaultPrimary?: boolean;
  modalTitle?: string;
  UploadCategory: UploadCategory;
  hide(): void;
  groupTag: string;
  aspectRatio?: number;
  setImagePath(item: ImageUpload): void;
  selectedImage?: ImageUpload;
  hideAlt?: boolean;
  hideName?: boolean;
  hideIsPrimary?: boolean;
  isForcedJpeg?: boolean;
};

const ImageUploadWithCroper = ({
  show,
  hide,
  setImagePath,
  groupTag,
  aspectRatio = 16 / 9,
  selectedImage,
  isDefaultPrimary,
  modalTitle = 'Image Upload',
  hideAlt,
  hideName,
  hideIsPrimary,
  UploadCategory,
  isForcedJpeg = false,
}: ImageUploadWithCroperTypes) => {
  return (
    <Modal
      show={show}
      className="image-upload-modal"
      onHide={() => {
        hide();
      }}
      centered
      size="xl"
    >
      <Modal.Header closeButton>
        <h3 className="modal-inner-title inter-font">{modalTitle}</h3>
      </Modal.Header>
      <Modal.Body>
        <ImageCropper
          hide={hide}
          isForcedJpeg={isForcedJpeg}
          isDefaultPrimary={isDefaultPrimary}
          groupTag={groupTag}
          setImagePath={setImagePath}
          aspectRatio={aspectRatio}
          selectedImage={selectedImage}
          hideAlt={hideAlt}
          hideName={hideName}
          hideIsPrimary={hideIsPrimary}
          UploadCategory={UploadCategory}
        />
      </Modal.Body>
    </Modal>
  );
};

export default ImageUploadWithCroper;

'use client';

import 'cropperjs/dist/cropper.css';
import '@/assets/style/imageUploadModal.scss';

import { ImageUpload, UploadCategory } from '@/types';

import ImageCropper from '../ImageCropper';
import { Modal } from '@/React-Bootstrap';
import { useState, useCallback } from 'react';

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
  isFirstImage: boolean;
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
  isFirstImage,
}: ImageUploadWithCroperTypes) => {
  const [isFirstUpload, setIsFirstUpload] = useState(true);

  // Wrap the setImagePath to track when first upload is done
  const handleImagePath = useCallback((item: ImageUpload) => {
    setImagePath(item);
    setIsFirstUpload(false);  // After first upload, disable cropping
  }, [setImagePath]);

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
  {isFirstImage && (
    <p className="text-sm text-gray-500">
      This will appear as the thumbnail for your experience on the Magucho website.
    </p>
  )}
      </Modal.Header>
      <Modal.Body>
        <ImageCropper
          hide={hide}
          isForcedJpeg={isForcedJpeg}
          isDefaultPrimary={isDefaultPrimary}
          groupTag={groupTag}
          setImagePath={handleImagePath}
          aspectRatio={aspectRatio}
          selectedImage={selectedImage}
          hideAlt={hideAlt}
          hideName={hideName}
          hideIsPrimary={hideIsPrimary}
          UploadCategory={UploadCategory}
          isFirstImage={isFirstUpload}
        />
      </Modal.Body>
    </Modal>
  );
};

export default ImageUploadWithCroper;

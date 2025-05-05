import 'cropperjs/dist/cropper.css';
import '@/assets/style/imageUploadModal.scss';

import { ImageUpload, UploadCategory } from '@/types';
import { useCallback, useEffect, useState } from 'react';

import AfterCroperForm from './AfterCropper.tsxForm';
import CropperElement from './CropperElement';
import { ModalName } from '@/types';

interface ImageCropperProps {
  groupTag?: string;
  showModal?: (modalName: ModalName) => void;
  hide?: () => void;
  setImagePath: (item: ImageUpload) => void;
  aspectRatio?: number;
  selectedImage?: ImageUpload;
  isDefaultPrimary?: boolean;
  hideAlt?: boolean;
  hideName?: boolean;
  UploadCategory: UploadCategory;
  hideIsPrimary?: boolean;
  isForcedJpeg?: boolean;
  isFirstImage: boolean;
}

const ImageCropper = ({
  showModal,
  hide,
  groupTag,
  setImagePath,
  aspectRatio = 262 / 340,
  selectedImage,
  isDefaultPrimary,
  hideAlt,
  hideIsPrimary,
  hideName,
  UploadCategory,
  isForcedJpeg = false,
  isFirstImage,
}: ImageCropperProps) => {
  const [showCroppedDataModal, setShowCroppedDataModal] =
    useState<boolean>(false);
  const [croppedImage, setCroppedImage] = useState<string>();
  const [fileName, setFileName] = useState('magucho');
  const [contentType, setContentType] = useState<string>('');

  const cropImage = useCallback((croppedImage: string) => {
    setCroppedImage(croppedImage);
    setShowCroppedDataModal(true);
  }, []);

  useEffect(() => {
    if (selectedImage) {
      setShowCroppedDataModal(true);
      setFileName(selectedImage.fileName);
    }
  }, [selectedImage]);

  const handleReset = useCallback(() => {
    setShowCroppedDataModal(false);
  }, []);

  if (showCroppedDataModal ) {
    return (
      <AfterCroperForm
        isDefaultPrimary={isDefaultPrimary}
        croppedImage={croppedImage}
        selectedImage={selectedImage}
        defaultFileName={fileName}
        showModal={showModal}
        hide={hide}
        groupTag={groupTag}
        setImagePath={setImagePath}
        handleReset={handleReset}
        hideAlt={hideAlt}
        hideName={hideName}
        hideIsPrimary={hideIsPrimary}
        UploadCategory={UploadCategory}
        contentType={contentType}
      />
    );
  }

  return (
    <CropperElement
      isFirstImage={isFirstImage}
      cropImage={cropImage}
      isForcedJpeg={isForcedJpeg}
      aspectRatio={aspectRatio}
      setFileName={setFileName}
      setContentType={setContentType}
    />
  );
};

export default ImageCropper;

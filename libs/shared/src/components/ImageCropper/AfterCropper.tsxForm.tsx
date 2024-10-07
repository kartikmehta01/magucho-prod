import { ActionType, ImageUpload, ModalName, UploadCategory } from '@/types';
import { Button, Col, Row } from 'react-bootstrap';
import React, { useCallback, useEffect, useState } from 'react';

import CheckBox from '@/elements/CheckBox';
import Input from '@/elements/Input';
import { useFileUpload } from 'hooks/useFileUpload';

const getButtonText = (isUpdate: boolean, loading: boolean) => {
  return loading
    ? isUpdate
      ? 'Updating...'
      : 'Uploading...'
    : isUpdate
      ? 'Update'
      : 'Upload';
};

interface IAfterCropperFormProps {
  croppedImage?: string;
  groupTag?: string;
  defaultFileName: string;
  UploadCategory: UploadCategory;
  showModal?: (modalName: ModalName) => void;
  hide?: () => void;
  handleReset?: () => void;
  setImagePath: (item: ImageUpload) => void;
  selectedImage?: ImageUpload;
  isDefaultPrimary?: boolean;
  hideAlt?: boolean;
  hideName?: boolean;
  hideIsPrimary?: boolean;
  contentType: string;
}

const AfterCroperForm: React.FC<IAfterCropperFormProps> = ({
  showModal,
  hide,
  groupTag,
  setImagePath,
  croppedImage,
  defaultFileName,
  selectedImage,
  isDefaultPrimary = false,
  hideAlt = false,
  hideIsPrimary = false,
  hideName = false,
  handleReset,
  UploadCategory,
  contentType,
}) => {
  const [loading, setLoading] = useState(false);
  const [alt, setAlt] = useState<string>('magucho');
  const [isPrimary, setIsPrimary] = useState<boolean>(isDefaultPrimary);
  const [isUpdate, setIsUpdate] = useState<boolean>(false);

  const { uploadBase64FileToS3Bucket } = useFileUpload();

  const uploadImage = useCallback(async () => {
    if (!croppedImage) return;
    try {
      setLoading(true);
      const uploadedData = await uploadBase64FileToS3Bucket({
        base64: croppedImage,
        fileName: defaultFileName,
        uploadCategory: UploadCategory,
        contentType: contentType,
      });
      const { preview, original: image } = uploadedData;
      const url = new URL(image as string);
      const imageDataToSet: ImageUpload = {
        publicUrl: String(image),
        basePath:
          url.pathname[0] === '/'
            ? url?.pathname?.slice(1)?.replace(defaultFileName, '')
            : url?.pathname,
        fileName: defaultFileName,
        groupTag: groupTag ?? 'default',
        actionType: ActionType.CREATE,
        alt: hideAlt ? undefined : alt,
        isPrimary: hideIsPrimary ? undefined : isPrimary,
        preview: preview,
      };

      setImagePath(imageDataToSet);
      setLoading(false);
      if (showModal) showModal(ModalName.CERTIFICATE_MODAL);
      if (hide) hide();
    } catch (err) {
      setLoading(false);
    }
  }, [
    alt,
    isPrimary,
    croppedImage,
    defaultFileName,
    groupTag,
    hide,
    hideAlt,
    hideIsPrimary,
    setImagePath,
    showModal,
    uploadBase64FileToS3Bucket,
  ]);
  const updateImage = useCallback(() => {
    if (!selectedImage) return;

    setLoading(true);
    const imageDataToSet: ImageUpload = {
      ...selectedImage,
      actionType: selectedImage.id ? ActionType.UPDATE : ActionType.CREATE,
      alt: hideAlt ? undefined : alt,
      isPrimary: hideIsPrimary ? undefined : isPrimary,
    };

    setImagePath(imageDataToSet);
    setLoading(false);
    if (showModal) showModal(ModalName.CERTIFICATE_MODAL);
    if (hide) hide();
  }, [
    alt,
    isPrimary,
    selectedImage,
    hide,
    hideAlt,
    hideIsPrimary,
    setImagePath,
    showModal,
  ]);

  const onAltChange = useCallback((val: string) => {
    setAlt(val);
  }, []);

  const changePrimaryTag = useCallback(() => {
    if (isDefaultPrimary || (selectedImage && selectedImage.isPrimary)) return;
    setIsPrimary((prev) => !prev);
  }, [isDefaultPrimary, selectedImage]);

  useEffect(() => {
    if (selectedImage) {
      setIsPrimary(selectedImage.isPrimary ?? isDefaultPrimary);
      setAlt(selectedImage.alt ?? 'magucho');
      setIsUpdate(true);
    }
  }, [selectedImage, isDefaultPrimary]);

  return (
    <div className="image-upload-modal">
      <div className="w-full">
        <div className="show-uploadImage">
          <img
            src={isUpdate ? selectedImage?.publicUrl : croppedImage}
            alt="cropped"
          />
        </div>
        <Row>
          {!hideName && (
            <Col md={6}>
              <Input
                label="Name"
                name="fileName"
                required
                type="text"
                disabled
                value={defaultFileName}
              />
            </Col>
          )}
          {!hideAlt && (
            <Col md={6}>
              <Input
                label="Alt title"
                name="alt"
                required={false}
                type="text"
                value={alt}
                onChange={onAltChange}
              />
            </Col>
          )}
        </Row>
        {!hideIsPrimary && (
          <Row>
            <Col>
              <CheckBox
                label="Is this the primary Image?"
                name="isGift"
                id="isPrimary"
                checked={isPrimary}
                onChange={changePrimaryTag}
              />
            </Col>
          </Row>
        )}
      </div>

      <div className="btn-container">
        {handleReset && (
          <Button
            disabled={!croppedImage || loading}
            variant="outline-primary"
            onClick={handleReset}
          >
            Reset
          </Button>
        )}
        <Button
          disabled={loading}
          variant="primary"
          onClick={isUpdate ? updateImage : uploadImage}
        >
          {getButtonText(isUpdate, loading)}
        </Button>
      </div>
    </div>
  );
};

export default AfterCroperForm;

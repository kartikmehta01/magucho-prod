'use client';

import { ADD, INFO, TAGCLOSE } from '@/assets/images';
import { ActionType, ImageUpload, UploadCategory } from '@/types';
import { Button, Form } from '@/React-Bootstrap';
import { memo, useCallback, useMemo, useState } from 'react';

import CustomImage from 'elements/ImageWithPlaceholder';
import Icon from '../Icon';
import ImageUploadWithCroper from '../ImageUploadWithCroper';
import ImageWithPlaceholder from '@/elements/ImageWithPlaceholder';
import { MAX_IMAGES_ALLOWED_TO_UPLOAD } from 'constants/static';
import { showToast } from '@/toast';

type UploadImagesWithoutRepeterProps = {
  title?: string;
  required: boolean;
  isViewOnly?: boolean;
  errors: any;
  multiple: boolean;
  listOfImages?: ImageUpload[];
  hoverTitle?: string;
  addUpdateImageData(item: ImageUpload): void;
  deleteImageData(item: ImageUpload): void;
  UploadCategory: UploadCategory;
  isForcedJpeg?: boolean;
};

const UploadImagesWithoutRepeter = ({
  title,
  required,
  isViewOnly,
  multiple,
  listOfImages = [],
  errors,
  hoverTitle,
  addUpdateImageData,
  deleteImageData,
  UploadCategory,
  isForcedJpeg = false,
}: UploadImagesWithoutRepeterProps) => {
  const [showUploadModal, setShowUploadModal] = useState<boolean>(false);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [selectedImage, setSelectedImage] = useState<ImageUpload>();
  const [position, setPosition] = useState<number>();

  const onSelectImage = useCallback((image: ImageUpload, ind: number = 0) => {
    setSelectedImage(image);
    setShowUploadModal(true);
    setPosition(ind + 1);
  }, []);

  const onAddClick = useCallback((ind: number = 0) => {
    setSelectedImage(undefined);
    setShowUploadModal(true);
    setPosition(ind + 1);
  }, []);

  const numberOfNonDeleteImages = useMemo(() => {
    let count = 0;
    if (listOfImages.length) {
      listOfImages.map((item) => {
        if (!item.actionType || item.actionType !== ActionType.DELETE) {
          count++;
        }
        return item;
      });
    }
    return count;
  }, [listOfImages]);

  const nonDeleteImages = useMemo(() => {
    return listOfImages?.filter(
      (item) => !item.actionType || item.actionType !== ActionType.DELETE,
    );
  }, [listOfImages]);

  const deleteImage = useCallback(
    (item?: ImageUpload) => {
      if (!item) {
        return;
      }
      if (item.isPrimary && numberOfNonDeleteImages > 1) {
        showToast(
          'Unable to delete. Please designate another image as the primary image.',
          'error',
        );
        return;
      }
      deleteImageData({
        ...item,
        actionType: ActionType.DELETE,
      });
    },
    [numberOfNonDeleteImages],
  );

  return (
    <Form.Group className="form-group mb-2" controlId="productImages">
      <Form.Label>{title ? title : 'Add Images'}</Form.Label>
      {required && <span className="text-danger mt-2">* </span>}
      {hoverTitle && (
        <div
          className="hover-container"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <ImageWithPlaceholder
            src={INFO}
            alt="Product"
            width={14}
            height={14}
            className="product-image"
          />
          {isHovered && <div className="hover-div">{hoverTitle}</div>}
        </div>
      )}
      <div className="image-outer-container">
        {nonDeleteImages?.map(
          (item, index: number, all) =>
            item.actionType !== ActionType.DELETE && (
              <div
                className="image-container c-pointer"
                key={item.id || `${index}-${Date.now()}`}
              >
                <CustomImage
                  src={
                    index + 1 === all.length || index + 2 === all.length
                      ? (item.preview ?? item.publicUrl)
                      : item.publicUrl
                  }
                  onClick={() => onSelectImage(item, index)}
                  alt="Image could appear later after creation"
                  width={50}
                  height={50}
                  className="product-image"
                />
                {!isViewOnly && (
                  <Button
                    variant="link"
                    className="delete-image"
                    onClick={() => deleteImage(item)}
                  >
                    <ImageWithPlaceholder
                      src={TAGCLOSE}
                      alt="Close"
                      width={6}
                      height={6}
                      className="tag-close"
                    />
                  </Button>
                )}
              </div>
            ),
        )}
        {multiple == false && listOfImages?.length ? null : (
          <Button
            disabled={isViewOnly || numberOfNonDeleteImages > 10}
            type="button"
            className="image-container c-pointer btn-with-no-style"
            onClick={() => onAddClick(nonDeleteImages?.length ?? 0)}
          >
            {multiple === false || title === 'Upload Customer Images' ? (
              <span className="material-symbols-outlined big-upload-icon">
                <Icon name="upload" height={40} width={40} />
              </span>
            ) : (
              <>
                {numberOfNonDeleteImages < MAX_IMAGES_ALLOWED_TO_UPLOAD && (
                  <ImageWithPlaceholder
                    src={ADD}
                    alt="Add"
                    width={15}
                    height={15}
                    className="action-btn"
                  />
                )}
              </>
            )}
          </Button>
        )}
      </div>
      <ImageUploadWithCroper
        isForcedJpeg={isForcedJpeg}
        isDefaultPrimary={numberOfNonDeleteImages > 0 ? false : true}
        groupTag={'default'}
        selectedImage={selectedImage}
        modalTitle={position === 1 ? 'Upload Banner Image' : `Upload additional images`}
        isFirstImage={position === 1}
        aspectRatio={16 / 9}
        show={showUploadModal}
        hide={() => setShowUploadModal(false)}
        setImagePath={addUpdateImageData}
        UploadCategory={UploadCategory}
        isFirstImage={position === 1}
      />
    </Form.Group>
  );
};
export default memo(UploadImagesWithoutRepeter);

'use client';

import { ActionType, UploadCategory } from '@/types';
import { Button, Col, Form } from '@/React-Bootstrap';
import { useCallback, useEffect, useState } from 'react';

import { AddImageHoverText } from 'constants/message';
import { CategoryUpload } from '@/types';
import { INFO } from '@/assets/images';
import Icon from '@/components/Icon';
import ImageUploadWithCroper from '@/components/ImageUploadWithCroper';
import ImageWithPlaceholder from '@/elements/ImageWithPlaceholder';
import { TAGCLOSE } from '@/assets/images';

interface IUploadImagesProps {
  name: string;
  label?: string;
  setImageData(name: string, content: any): void;
  errors: any;
  getValues(name: string): [];
  index?: number;
  imagesAvailable?: CategoryUpload;
  UploadCategory: UploadCategory;
}

export default function CategoryImageUpload({
  name,
  errors,
  label,
  setImageData,
  getValues,
  index,
  imagesAvailable,
  UploadCategory,
}: IUploadImagesProps) {
  const [oneImage, setOneImage] = useState<CategoryUpload>();
  const [showImageUpload, setShowImageUpload] = useState<boolean>(false);
  const [isHovered, setIsHovered] = useState<boolean>(false);

  const deleteItem = useCallback(() => {
    const pre = getValues(name);
    const deletedItem = pre.find(
      (ele: CategoryUpload) => ele.actionType === ActionType.DELETE,
    );
    setOneImage(deletedItem);
    if (deletedItem) {
      setImageData(name, [deletedItem]);
    }
  }, []);

  const filterOutTheSelectedItem = (item: CategoryUpload) => {
    if (item.id && item.actionType === ActionType.UPDATE) {
      setOneImage({ ...item, isPrimary: true, actionType: ActionType.DELETE });
      setImageData(name, [
        { ...item, isPrimary: true, actionType: ActionType.DELETE },
      ]);
    } else if (item.id) {
      setOneImage({ ...item, isPrimary: true, actionType: ActionType.DELETE });
    } else {
      deleteItem();
    }
  };

  const createItem = useCallback((item: CategoryUpload) => {
    setOneImage({ ...item, isPrimary: true, actionType: ActionType.CREATE });
  }, []);

  useEffect(() => {
    if (imagesAvailable) {
      setOneImage({
        ...imagesAvailable,
        isPrimary: true,
        actionType: ActionType.UPDATE,
      });
    }
  }, [imagesAvailable]);

  useEffect(() => {
    if (oneImage) {
      const pre = getValues(name);
      const oneImageActionType = oneImage.actionType;
      const isExist = pre?.find(
        (ele: CategoryUpload) => ele.actionType === oneImageActionType,
      );
      const uniq = pre?.filter((ele) => 'actionType' in ele);
      if (uniq && !isExist && imagesAvailable?.id) {
        setImageData(name, [...uniq, oneImage]);
      } else {
        setImageData(name, [oneImage]);
      }
    } else {
      setImageData(name, []);
    }
  }, [oneImage, name, setImageData, getValues]);

  const getErrorMessage = useCallback(
    (index: number | undefined, name: string, subName?: string) => {
      let message = '';
      if (subName && errors[name]?.length) {
        message = errors[name][index || 0][subName]?.message;
      } else {
        message = errors[name]?.message;
      }
      if (message) return <p className="text-danger mt-2">{message}</p>;
      return null;
    },
    [errors],
  );

  return (
    <Col md={6}>
      <Form.Group className="form-group" controlId="productImages">
        <Form.Label>{label ?? 'Add Images'}</Form.Label>
        <span className="text-danger ml-1">* </span>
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
          {isHovered && <div className="hover-div">{AddImageHoverText}</div>}
        </div>

        <div className="image-outer-container">
          {oneImage && oneImage.actionType !== ActionType.DELETE && (
            <div className="image-container" key={oneImage.publicUrl}>
              <ImageWithPlaceholder
                src={oneImage.preview ?? oneImage.publicUrl}
                alt="Product"
                width={50}
                height={50}
                className="product-image"
              />
              <Button
                variant="link"
                className="delete-image"
                onClick={() => filterOutTheSelectedItem(oneImage)}
              >
                <ImageWithPlaceholder
                  src={TAGCLOSE}
                  alt="Close"
                  width={6}
                  height={6}
                  className="tag-close"
                />
              </Button>
            </div>
          )}
          {(oneImage?.actionType === ActionType.DELETE || !oneImage) && (
            <div
              className="image-container c-pointer"
              onClick={() => {
                setShowImageUpload(true);
              }}
            >
              <span className="material-symbols-outlined big-upload-icon">
                <Icon name="upload" height={40} width={40} />
              </span>
            </div>
          )}
        </div>
        {getErrorMessage(index, name)}
      </Form.Group>
      <ImageUploadWithCroper
        groupTag={'Category Image'}
        modalTitle="Category Image"
        isForcedJpeg
        show={showImageUpload}
        aspectRatio={12 / 16}
        hide={() => setShowImageUpload(false)}
        setImagePath={(item: CategoryUpload) => createItem(item)}
        hideAlt={true}
        hideIsPrimary={true}
        hideName={true}
        UploadCategory={UploadCategory}
        isFirstImage={true}
      />
    </Col>
  );
}

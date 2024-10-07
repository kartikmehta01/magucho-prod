'use client';

import { ActionType, ImageUpload, UploadCategory } from '@/types';
import { useCallback, useEffect, useState } from 'react';

import { AddImageHoverText } from 'constants/message';
import { Order } from '@/components/RepeatableChild';
import UploadImagesWithoutRepeter from '@/components/UploadImages/WithoutRepeter';
import { updateOrAddToList } from '@/features/vendor/constants/helper';

export interface ImageUploadWithOrder extends Order {
  groupedImage: ImageUpload[];
  groupedTag: string;
}

interface AssetImageUploadProps {
  imageList?: ImageUpload[];
  name: string;
  setImageData(name: string, content: any): void;
  errors: any;
  getValues(name: string): [];
  isViewOnly?: boolean;
  required: boolean;
  UploadCategory: UploadCategory;
  isForcedJpeg?: boolean;
}

export default function AssetImageUpload({
  imageList,
  errors,
  setImageData,
  name,
  required,
  isViewOnly,
  UploadCategory,
  isForcedJpeg = false,
}: AssetImageUploadProps) {
  const [listOfImages, setListOfImages] = useState<ImageUpload[]>();

  useEffect(() => {
    if (imageList && !listOfImages) {
      setListOfImages(imageList);
    }
  }, [imageList, listOfImages]);

  useEffect(() => {
    if (listOfImages) {
      setImageData(name, listOfImages);
    }
  }, [listOfImages]);

  const addUpdateImageData = useCallback(
    (item: ImageUpload) => {
      let previousListOfImage = listOfImages ? [...listOfImages] : [];
      if (item.actionType === ActionType.DELETE && !item.id) {
        previousListOfImage = previousListOfImage?.filter(
          (image) => image.publicUrl !== item.publicUrl,
        );
      } else if (
        item.actionType === ActionType.DELETE ||
        item.actionType === ActionType.UPDATE
      ) {
        previousListOfImage = previousListOfImage?.map((image) => {
          if (image.id === item.id)
            return { ...item, actionType: item.actionType };
          return image;
        });
      } else {
        previousListOfImage = updateOrAddToList(previousListOfImage, item);
      }

      if (item.isPrimary) {
        previousListOfImage = previousListOfImage.map((image) => {
          if (image.publicUrl !== item.publicUrl)
            return {
              ...image,
              isPrimary: false,
              actionType: image.actionType ?? ActionType.UPDATE,
            };
          return image;
        });
        setListOfImages(previousListOfImage);
      } else {
        setListOfImages(previousListOfImage);
      }
    },
    [listOfImages],
  );

  const deleteImageData = useCallback(
    (item: ImageUpload) => {
      if (item.actionType === ActionType.DELETE && !item.id) {
        setListOfImages((pre) =>
          pre?.filter((image) => image.publicUrl !== item.publicUrl),
        );
      } else if (item.actionType === ActionType.DELETE) {
        setListOfImages((pre) =>
          pre?.map((image) => {
            if (image.id === item.id)
              return { ...item, actionType: item.actionType };
            return image;
          }),
        );
      }
    },
    [listOfImages],
  );

  useEffect(() => {
    if (listOfImages) {
      setImageData(name, listOfImages);
    }
  }, [listOfImages]);

  function getFirstErrorMessage(errors: any) {
    for (const error of errors) {
      if (error?.fileName && error?.fileName?.message) {
        return error.fileName.message;
      }
      if (error?.basePath && error?.basePath?.message) {
        return error.basePath.message;
      }
      if (error?.publicUrl && error?.publicUrl?.message) {
        return error.publicUrl.message;
      }
    }
    return '';
  }

  const getErrorMessage = useCallback(
    (index: number | undefined, name: string, subName?: string) => {
      let message = '';
      if (subName && errors[name]?.length) {
        message = errors[name][index || 0][subName]?.message;
      } else if (errors[name] && Array.isArray(errors[name])) {
        message = getFirstErrorMessage(errors[name]);
      } else {
        message = errors[name]?.message;
      }
      if (message) return <p className="text-danger mb-3">{message}</p>;
      return null;
    },
    [errors, errors?.images, errors?.images?.message],
  );

  return (
    <>
      <UploadImagesWithoutRepeter
        isForcedJpeg={isForcedJpeg}
        title="Upload Images (min 5, max 10)"
        hoverTitle={AddImageHoverText}
        required={required}
        isViewOnly={isViewOnly}
        multiple
        errors={errors}
        listOfImages={listOfImages}
        addUpdateImageData={addUpdateImageData}
        deleteImageData={deleteImageData}
        UploadCategory={UploadCategory}
      />
      {getErrorMessage(undefined, 'images')}
    </>
  );
}

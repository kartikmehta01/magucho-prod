'use client';

import RepeatableChild, { Order } from '@/components/RepeatableChild';
import { useCallback, useEffect, useState } from 'react';

import { ActionType } from '@/types';
import AssetMultiImageUpload from '@/components/UploadImages/AssetMultiImageUpload';
import { ImageUpload } from 'types/image';
import { imagesArrayGroupTag } from 'lib/helper/functional';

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
}

export default function AssetImageUpload({
  imageList,
  errors,
  getValues,
  setImageData,
  name,
  required,
  isViewOnly,
}: AssetImageUploadProps) {
  const [listOfImages, setListOfImages] = useState<ImageUploadWithOrder[]>([]);
  useEffect(() => {
    if (imageList?.length) {
      const updatedList: [ImageUpload[]] = imagesArrayGroupTag(imageList ?? []);
      const finalList = updatedList?.map((item, index) => {
        return {
          groupedImage: item,
          order: index,
          groupedTag: item[0]?.groupTag ?? '',
        };
      });
      setListOfImages(finalList);
    }
  }, [imageList]);

  const updateGroupByElement = useCallback((item: ImageUploadWithOrder[]) => {
    const previousList = getValues(name) as ImageUpload[];
    const listOfGroupTag = item.map((ele) =>
      ele.groupedImage?.length ? ele.groupedImage[0].groupTag : '',
    );
    const finalList = previousList?.map((item) => {
      if (!listOfGroupTag.includes(item.groupTag ?? '')) {
        if (item.id) {
          return { ...item, actionType: ActionType.DELETE };
        }
        return '';
      }
      return item;
    });
    const finalFilteredList = finalList?.filter((item) => item);
    setImageData(name, finalFilteredList);
    const UpdatedItem = item.map((ele) => {
      if (!ele.groupedImage) {
        return { ...ele, groupedImage: [] };
      }
      return ele;
    });
    setListOfImages(UpdatedItem);
  }, []);

  const setListOfImage = useCallback(
    (name: string, item: ImageUpload[]) => {
      const updatedList: [ImageUpload[]] = imagesArrayGroupTag(item ?? []);
      const finalList = updatedList?.map((item, index) => {
        return {
          groupedImage: item,
          order: index,
          groupedTag: item[0]?.groupTag ?? '',
        };
      });
      const listOfGroupTag = listOfImages.map((ele) =>
        ele.groupedImage?.length ? ele.groupedImage[0].groupTag : '',
      );
      const UpdatedListOfImage = [...listOfImages].map((item) => {
        if (item.groupedTag) {
          return {
            ...item,
            groupedImage: finalList?.find(
              (newItem) => newItem.groupedTag === item.groupedTag,
            )?.groupedImage,
          };
        } else {
          const findedItem = finalList?.find(
            (newItem) => !listOfGroupTag.includes(newItem.groupedTag),
          );
          return {
            ...item,
            groupedImage: findedItem?.groupedImage,
            groupedTag: findedItem?.groupedTag,
          };
        }
      });
      if (UpdatedListOfImage.length) {
        setListOfImages(UpdatedListOfImage as ImageUploadWithOrder[]);
      } else {
        setListOfImages(finalList);
      }
      setImageData(name, item);
    },
    [listOfImages],
  );
  return (
    <RepeatableChild<ImageUploadWithOrder>
      listOfElements={listOfImages}
      setListOfElements={updateGroupByElement}
    >
      <AssetMultiImageUpload
        errors={errors}
        getValues={getValues}
        setImageData={setListOfImage}
        name={name}
        required={required}
        isViewOnly={isViewOnly}
      />
    </RepeatableChild>
  );
}

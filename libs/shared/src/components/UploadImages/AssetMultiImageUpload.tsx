'use client';

import { ADD, TAGCLOSE } from '@/assets/images';
import { ActionType, ImageUpload, UploadCategory } from '@/types';
import { Button, Col, Form, Row } from '@/React-Bootstrap';
import { useCallback, useEffect, useState } from 'react';

import ImageUploadWithCroper from '../ImageUploadWithCroper';
import { ImageUploadWithOrder } from '@/features/vendor/components/AssestCreation/steps/StepsHelper/AssetImageUpload';
import ImageWithPlaceholder from '@/elements/ImageWithPlaceholder';
import Input from '@/elements/Input';
import { mappedInfoDescription } from 'constants/static';

type AssetMultiImageUploadProps = {
  name: string;
  setImageData(name: string, content: any): void;
  errors: any;
  getValues(name: string): [];
  index?: number;
  is_Title?: boolean;
  multiple?: boolean;
  required: boolean;
  title?: string;
  item?: ImageUploadWithOrder;
  isViewOnly?: boolean;
  setNumberOfImageSection?: React.Dispatch<React.SetStateAction<number>>;
  numberOfImageSection?: number;
  uploadCategory: UploadCategory;
};

export default function AssetMultiImageUpload({
  name,
  errors,
  setImageData,
  getValues,
  index,
  multiple,
  is_Title = true,
  title,
  required = false,
  item,
  isViewOnly = false,
  uploadCategory = UploadCategory.ASSET_IMAGE,
}: AssetMultiImageUploadProps) {
  const [listOfImages, setListOfImages] = useState<ImageUpload[]>([]);
  const [showImageUpload, setShowImageUpload] = useState<boolean>(false);
  const [groupTag, setGroupTag] = useState<string>('');
  const [isHovered, setIsHovered] = useState(false);
  const [gotTag, setGotTag] = useState<string>('');
  const [titleError, setTitleError] = useState<string>('');

  const filterOutTheSelectedItem = useCallback(
    (item: ImageUpload) => {
      if (item.id) {
        setListOfImages((pre) =>
          pre.map((filterOut) => {
            if (filterOut.fileName === item.fileName) {
              filterOut = { ...filterOut, actionType: ActionType.DELETE };
              return filterOut;
            }
            return filterOut;
          }),
        );
        return;
      }
      setListOfImages((pre) =>
        pre.filter((filterOut) => filterOut.fileName !== item.fileName),
      );
      const pre = getValues(name) as ImageUpload[];
      const finalPrelist = pre.filter(
        (filterOut) => filterOut.fileName !== item.fileName,
      );
      setImageData(name, finalPrelist);
    },
    [listOfImages],
  );

  const handleChange = useCallback(
    (e: any) => {
      setGroupTag(e.target.value);
      if (item && item?.groupedImage?.length > 0) {
        setListOfImages((pre) =>
          pre.map((filterOut) => {
            if (filterOut.groupTag === gotTag && !filterOut.actionType) {
              setGotTag(e.target.value);
              filterOut = {
                ...filterOut,
                groupTag: e.target.value,
                actionType: ActionType.UPDATE,
              };
              return filterOut;
            }
            return filterOut;
          }),
        );
      }
    },
    [item, gotTag],
  );

  useEffect(() => {
    if (item?.groupedImage?.length) {
      const realValue = item.groupedImage.filter(
        (ele) => ele.actionType === ActionType.DELETE,
      );
      if (realValue.length === item?.groupedImage?.length) {
        return;
      }
      setListOfImages(item?.groupedImage);
      setGroupTag(item?.groupedImage[0]?.groupTag ?? '');
      setGotTag(item?.groupedImage[0]?.groupTag ?? '');
    } else {
      setListOfImages([]);
      setGroupTag('');
      setGotTag('');
      setTitleError('');
    }
  }, [item]);

  useEffect(() => {
    if (listOfImages.length) {
      const pre = getValues(name);
      if (pre && JSON.stringify(pre) !== JSON.stringify(listOfImages)) {
        let array = [...pre, ...listOfImages];
        if (multiple === false) {
          array = [...listOfImages];
        }
        const key = 'fileName';
        const arrayUniqueByKey = [
          ...new Map(array.map((item) => [item[key], item])).values(),
        ];
        setImageData(name, arrayUniqueByKey);
      } else {
        setImageData(name, listOfImages);
      }
    }
  }, [listOfImages, name]);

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
    <Row>
      <Col md={4}>
        {is_Title && (
          <Form.Group className="form-group" controlId={name}>
            <Input
              name=""
              errors={errors}
              type="text"
              label="Images group name"
              defaultValue={groupTag}
              placeholder="Enter Images group name"
              onChange={handleChange}
              required={true}
              isEvent={true}
              hoverTitle={
                mappedInfoDescription.ASSET_CREATION_INFO.HOME.IMAGES_GROUP_NAME
              }
            />
            {titleError ? (
              <p className="text-danger mt-2">{titleError}</p>
            ) : (
              getErrorMessage(index, name, 'groupTag')
            )}
          </Form.Group>
        )}
      </Col>
      <Col md={8}>
        <Form.Group className="form-group" controlId="productImages">
          <Form.Label>{title ? title : 'Add Images'}</Form.Label>
          <div className="image-outer-container">
            {listOfImages?.map(
              (item, index) =>
                item.actionType !== ActionType.DELETE && (
                  <div className="image-container" key={item.id ?? index}>
                    <ImageWithPlaceholder
                      src={item.publicUrl}
                      alt="Product"
                      width={50}
                      height={50}
                      className="product-image"
                    />
                    {!isViewOnly && (
                      <Button
                        variant="link"
                        className="delete-image"
                        onClick={() => filterOutTheSelectedItem(item)}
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
                disabled={isViewOnly}
                type="button"
                className="image-container c-pointer btn-with-no-style image-upload-btn"
                onClick={() => {
                  if (groupTag || !is_Title) {
                    setShowImageUpload(true);
                    setTitleError('');
                  } else {
                    setTitleError('Title is required!');
                  }
                }}
              >
                <ImageWithPlaceholder
                  src={ADD}
                  alt="Add"
                  width={24}
                  height={24}
                  className="action-btn"
                />
              </Button>
            )}
          </div>
          {getErrorMessage(index, name)}
        </Form.Group>
      </Col>
      <ImageUploadWithCroper
        UploadCategory={uploadCategory}
        groupTag={groupTag}
        show={showImageUpload}
        hide={() => setShowImageUpload(false)}
        setImagePath={(item: ImageUpload) => {
          setListOfImages((pre) => [
            ...pre,
            { ...item, actionType: ActionType.CREATE },
          ]);
        }}
        isFirstImage={true}
      />
    </Row>
  );
}

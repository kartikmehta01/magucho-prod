'use client';

import { ADD, INFO, TAGCLOSE } from '@/assets/images';
import { ActionType, ImageUpload, UploadCategory } from '@/types';
import { Button, Col, Form } from '@/React-Bootstrap';
import { memo, useCallback, useEffect, useState } from 'react';

import { AddImageHoverText } from 'constants/message';
import CustomImage from 'elements/ImageWithPlaceholder';
import Icon from '../Icon';
import ImageUploadWithCroper from '../ImageUploadWithCroper';
import ImageWithPlaceholder from '@/elements/ImageWithPlaceholder';
import Input from '@/elements/Input';
import LoadingSpinner from '../LoadingSpinner';
import { imagesArrayGroupTag } from 'lib/helper/functional';

type UploadImagesProps = {
  name: string;
  setImageData(name: string, content: any): void;
  errors: any;
  getValues(name: string): [];
  index?: number;
  is_Title?: boolean;
  multiple?: boolean;
  required: boolean;
  title?: string;
  extraClass?: string;
  deleteClass?: string;
  UploadCategory: UploadCategory;
  item?: ImageUpload[];
  isViewOnly?: boolean;
  deletedItem?: ImageUpload[];
  setDeletedItem?: React.Dispatch<React.SetStateAction<undefined>>;
  setOutputImage?: React.Dispatch<any>;
  setNumberOfImageSection?: React.Dispatch<React.SetStateAction<number>>;
  numberOfImageSection?: number;
  hideAlt?: boolean;
  hideName?: boolean;
  hideIsPrimary?: boolean;
  unoptimized?: boolean;
  isLogo?: boolean;
  isLoading?: boolean;
  aspectRatio?: number;
};
const UploadImages = memo(
  ({
    name,
    errors,
    setImageData,
    getValues,
    index,
    required,
    deleteClass = '',
    extraClass = '',
    multiple,
    is_Title = true,
    title,
    item,
    deletedItem,
    setDeletedItem,
    setOutputImage,
    isViewOnly = false,
    hideIsPrimary = false,
    hideAlt = false,
    hideName = false,
    UploadCategory,
    unoptimized = false,
    isLogo = false,
    isLoading = false,
    aspectRatio = 16 / 9,
  }: UploadImagesProps) => {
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
        const filteredItems = listOfImages.filter(
          (filterOut) => filterOut.fileName !== item.fileName,
        );
        setListOfImages(filteredItems);
        setImageData(name, filteredItems);
      },
      [listOfImages],
    );

    const handleChange = useCallback(
      (e: any) => {
        setGroupTag(e.target.value);
        if (item && item?.length > 0) {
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
      if (item?.length) {
        const realValue = item.filter(
          (ele) => ele.actionType === ActionType.DELETE,
        );
        if (realValue.length === item.length) {
          return;
        }
        setListOfImages(item);
        setGroupTag(item[0].groupTag ?? '');
        setGotTag(item[0].groupTag ?? '');
      } else {
        setListOfImages([]);
      }
    }, [item?.length, item?.[0]?.publicUrl]);

    useEffect(() => {
      if (listOfImages?.length) {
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

    useEffect(() => {
      if (deletedItem && deletedItem[0].groupTag) {
        const tag = deletedItem[0].groupTag;
        let pre: ImageUpload[] = getValues(name);
        pre = pre.filter((item) => {
          if (item.groupTag === tag && !item.id) {
            setGroupTag('');
            return false;
          }
          return true;
        });
        if (pre.length > 0) {
          pre = pre.map((filterOut) => {
            if (filterOut.groupTag === tag && filterOut.id) {
              filterOut = { ...filterOut, actionType: ActionType.DELETE };
            }
            return filterOut;
          });
        }
        setImageData(name, pre);
        setOutputImage && setOutputImage(imagesArrayGroupTag(pre ?? []));
        if (setDeletedItem) {
          setDeletedItem(undefined);
        }
      }
    }, [deletedItem]);
    return (
      <>
        <Col md={4}>
          {is_Title && (
            <Form.Group className="form-group" controlId={name}>
              <Form.Label>Images group name</Form.Label>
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
                {isHovered && <div className="hover-div">Give A group Tag</div>}
              </div>
              <Input
                name=""
                errors={errors}
                type="text"
                defaultValue={groupTag}
                placeholder="Enter Images group name"
                onChange={handleChange}
                required={required}
              />
              {titleError ? (
                <p className="text-danger mt-2">{titleError}</p>
              ) : (
                getErrorMessage(index, name, 'groupTag')
              )}
            </Form.Group>
          )}
        </Col>
        <Col md={6} key={`${Date.now()}-${Math.floor(Math.random() * 1000)}`}>
          <Form.Group className="form-group" controlId="productImages">
            <Form.Label>{title ? title : 'Add Images'}</Form.Label>
            {required && <span className="text-danger mt-2">* </span>}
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
              {isHovered && (
                <div className="hover-div">{AddImageHoverText}</div>
              )}
            </div>
            <div className="image-outer-container">
              {listOfImages?.map(
                (item) =>
                  item.actionType !== ActionType.DELETE && (
                    <div
                      className="image-container"
                      key={item.id || `${index}-${Date.now()}`}
                    >
                      {isLoading ? (
                        <LoadingSpinner extraClass="listing-spinner-no-height" />
                      ) : (
                        <CustomImage
                          src={item.preview ?? item.publicUrl}
                          alt="Product"
                          width={50}
                          height={50}
                          unoptimized={unoptimized}
                          className={`product-image ${isLogo ? 'logo-img' : ''} ${extraClass ?? ''}`}
                        />
                      )}
                      {!isViewOnly && (
                        <Button
                          variant="link"
                          className={`delete-image ${deleteClass}`}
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
                  className="image-container c-pointer btn-with-no-style"
                  onClick={() => {
                    if (groupTag || !is_Title) {
                      setShowImageUpload(true);
                      setTitleError('');
                    } else {
                      setTitleError('Title is required!');
                    }
                  }}
                >
                  {multiple === false ? (
                    <span className="material-symbols-outlined big-upload-icon">
                      <Icon name="upload" height={40} width={40} />
                    </span>
                  ) : (
                    <ImageWithPlaceholder
                      src={ADD}
                      alt="Add"
                      width={24}
                      height={24}
                      className="action-btn"
                    />
                  )}
                </Button>
              )}
            </div>
            {getErrorMessage(index, name)}
          </Form.Group>
        </Col>
        <ImageUploadWithCroper
          aspectRatio={aspectRatio}
          groupTag={groupTag}
          hideAlt={hideAlt}
          hideIsPrimary={hideIsPrimary}
          hideName={hideName}
          show={showImageUpload}
          UploadCategory={UploadCategory}
          hide={() => setShowImageUpload(false)}
          setImagePath={(item: ImageUpload) => {
            setListOfImages((pre) => [
              ...pre,
              { ...item, actionType: ActionType.CREATE },
            ]);
          }}
          isFirstImage={true}
        />
      </>
    );
  },
);
export default UploadImages;

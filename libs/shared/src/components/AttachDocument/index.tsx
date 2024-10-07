import { ActionType, FileUpload, UploadCategory } from '@/types';
import { Button, Col, Form, Row } from '@/React-Bootstrap';
import {
  FILE_UPLOAD_SUPPORTED_EXTENSION,
  MAX_FILE_UPLOAD_SIZE,
  mappedInfoDescription,
} from 'constants/static';
import { useCallback, useEffect, useMemo, useState } from 'react';

import Input from 'elements/Input';
import { MAX_NUMBER_OF_DYNAMIC_SECTION } from 'constants/config';
import Manipulation from '../Manipulation';
import { UploadType } from '@/types';
import { getParsedFileName } from '@/features/vendor/constants/helper';
import { useFileUpload } from 'hooks/useFileUpload';

interface AttachDocumentProps {
  errors: any;
  register: any;
  disabled?: boolean;
  getValues(name?: string): FileUpload[];
  setValue(name: string, content: any): void;
  previousList?: FileUpload[];
}

interface LocalFileUploadList extends FileUpload {
  file?: File | null;
  localError?: string;
  isUploading?: boolean;
}

export default function AttachDocument({
  register,
  errors,
  disabled = false,
  previousList,
  setValue,
  getValues,
}: AttachDocumentProps) {
  const [localList, setLocalList] = useState<LocalFileUploadList[]>();
  const [showErrorMessage, setShowErrorMessage] = useState<any>({});
  const { uploadFileToS3Bucket } = useFileUpload();

  const updatedSortedList = useMemo(() => {
    if (localList) {
      const copyOfExistingList = [...localList];
      const filteredList = copyOfExistingList.filter(
        (one) => one.actionType !== ActionType.DELETE,
      );
      return filteredList.sort((a, b) => a.order - b.order);
    }
    return [];
  }, [localList]);

  // const isDelete = useMemo(() => {
  //   if (!localList) return false;
  //   if (localList.length === 0) return false;
  //   const copyOfList = [...localList];
  //   const updatedList = copyOfList.filter(
  //     (one) => one.actionType !== ActionType.DELETE,
  //   );
  //   if (updatedList.length <= 1) return false;
  //   return true;
  // }, [localList]);

  const isAdd = useMemo(() => {
    if (!localList) return true;
    if (localList.length === 0) return true;
    const copyOfList = [...localList];
    const updatedList = copyOfList.filter(
      (one) => one.actionType !== ActionType.DELETE,
    );
    if (updatedList.length < MAX_NUMBER_OF_DYNAMIC_SECTION) return true;
    return false;
  }, [localList]);

  useEffect(() => {
    if (previousList && previousList.length !== 0) {
      setTheUpdateList(previousList);
    }
  }, [previousList]);

  useEffect(() => {
    if (!localList || localList?.length === 0) {
      setTheUpdateList(
        [
          {
            order: 1,
            docTitle: '',
            basePath: '',
            fileName: '',
            publicUrl: '',
            uploadType: UploadType.DOCUMENT,
            actionType: ActionType.CREATE,
          },
        ],
        false,
      );
      return;
    }
    const copyOfList = [...localList];
    const updatedList = copyOfList.filter(
      (one) => one.actionType !== ActionType.DELETE,
    );
    if (updatedList.length === 0) {
      const copyList = [...localList];
      copyList.sort((a, b) => b.order - a.order);
      setTheUpdateList(
        [
          ...localList,
          {
            order: copyList[0].order + 1,
            docTitle: '',
            basePath: '',
            fileName: '',
            publicUrl: '',
            uploadType: UploadType.DOCUMENT,
            actionType: ActionType.CREATE,
          },
        ],
        false,
      );
    }
  }, [localList]);

  useEffect(() => {
    if (errors.documents?.message) {
      setShowErrorMessage({
        [`docTitle1`]: { message: errors.documents.message },
        [`fileName1`]: { message: errors.documents.message },
      });
    } else if (errors.documents?.length) {
      const listOfItem = getValues('documents');
      let errosToSet = {};
      for (let i = 0; i < errors?.documents?.length || 0; i++) {
        if (errors.documents[i]) {
          errosToSet = {
            ...errosToSet,
            [`docTitle${listOfItem[i].order}`]: errors.documents[i].docTitle,
            [`fileName${listOfItem[i].order}`]: errors.documents[i].basePath,
          };
        }
      }
      setShowErrorMessage(errosToSet);
    } else {
      setShowErrorMessage({});
    }
  }, [errors?.documents, errors?.documents?.message]);

  const setTheUpdateList = (list: FileUpload[], isAddToHook?: boolean) => {
    isAddToHook = isAddToHook === undefined ? true : isAddToHook;
    if (list.length) {
      setLocalList(list);
      if (isAddToHook) {
        setValue('documents', list);
        list.map((item) => {
          if (item.actionType === ActionType.DELETE) {
            setValue(`docTitle${item.order}`, '');
            setValue(`fileName${item.order}`, '');
          } else {
            setValue(`docTitle${item.order}`, item.docTitle);
            setValue(`fileName${item.order}`, item.fileName);
          }
        });
      }
    }
  };

  const handleAddSection = useCallback(
    (afterOrder: number) => {
      if (localList) {
        const value = {
          order: afterOrder + 1,
          docTitle: '',
          basePath: '',
          fileName: '',
          publicUrl: '',
          uploadType: UploadType.DOCUMENT,
          actionType: ActionType.CREATE,
        };
        const copyList = [...localList];
        copyList.sort((a, b) => a.order - b.order);
        const indexOfWhereToPlace = copyList.findIndex(
          (item) => item.order === afterOrder,
        );
        copyList.splice(indexOfWhereToPlace, 0, value);
        let skipOrderUpdate = true;
        const mappedArray = copyList.map((item) => {
          if (item.order >= afterOrder + 1) {
            if (skipOrderUpdate) {
              skipOrderUpdate = false;
              return item;
            }
            const updatedObject = { ...item, order: item.order + 1 };
            if (updatedObject?.id) {
              updatedObject.actionType = ActionType.UPDATE;
            }
            return updatedObject;
          }
          return item;
        });
        setTheUpdateList(mappedArray);
      }
    },
    [localList],
  );

  const handleRemove = useCallback(
    (orderIdToRemove: number) => {
      if (localList) {
        const copyList = [...localList];
        copyList.sort((a, b) => a.order - b.order);
        const foundElement = copyList.find(
          (item) => item.order === orderIdToRemove,
        );
        if (foundElement?.id) {
          const updatedList = copyList.map((item) => {
            if (item.order === orderIdToRemove) {
              const updatedItem = { ...item, actionType: ActionType.DELETE };
              return updatedItem;
            }
            return item;
          });
          setTheUpdateList(updatedList);
        } else {
          const updatedList = copyList.filter(
            (item) => item.order !== orderIdToRemove,
          );
          setTheUpdateList(updatedList);
        }
      }
    },
    [localList],
  );

  const handleUpload = useCallback(
    async (e: any, order: number) => {
      e.preventDefault();
      const foundElement = updatedSortedList.find(
        (item) => item.order === order,
      );
      handleContentChange(
        {
          isUploading: true,
        },
        order,
      );
      if (
        !foundElement ||
        JSON.stringify(foundElement) === JSON.stringify({})
      ) {
        handleContentChange(
          {
            localError: 'Can not upload the document',
          },
          order,
        );
        return;
      }

      if (!foundElement.file) {
        handleContentChange(
          {
            localError: 'File is Required',
          },
          order,
        );
        return;
      }

      if (!foundElement.fileName) {
        handleContentChange(
          {
            localError: 'File Name is Required',
          },
          order,
        );
        return;
      }
      if (foundElement.fileName && foundElement.file?.name) {
        const fileType: string =
          foundElement.file?.name?.split('.').pop() ?? '';
        if (fileType && !FILE_UPLOAD_SUPPORTED_EXTENSION.includes(fileType)) {
          let IMAGE_UPLOAD_DOCS_MESSAGE = FILE_UPLOAD_SUPPORTED_EXTENSION?.map(
            (item) => {
              return item?.toUpperCase();
            },
          ).join(',');
          handleContentChange(
            {
              localError: `Unsupported File format. Only ${IMAGE_UPLOAD_DOCS_MESSAGE} files are allowed to upload`,
            },
            order,
          );
          return;
        }
      }
      const fileUrl = await uploadFileToS3Bucket({
        file: foundElement.file,
        uploadCategory: UploadCategory.ASSET_DOCS,
        fileName: getParsedFileName(foundElement.fileName),
        contentType: foundElement?.file?.type,
      });
      handleContentChange(
        {
          isUploading: true,
        },
        order,
      );

      const splitFilePath = String(fileUrl).split('/') ?? [];
      const commonProperties = {
        ...foundElement,
        basePath: splitFilePath[2],
        publicUrl: String(fileUrl),
        uploadType: UploadType.DOCUMENT,
      };

      const objectToAdd = foundElement?.id
        ? { ...commonProperties, actionType: ActionType.UPDATE }
        : { ...commonProperties, actionType: ActionType.CREATE };
      handleContentChange(objectToAdd, order);
    },
    [updatedSortedList],
  );

  const handleContentChange = useCallback(
    (value: string | any, order: number) => {
      if (localList && localList.length) {
        if (typeof value === 'string') {
          const copyOfExistingList = [...localList];
          const updatedList = copyOfExistingList.map((item) => {
            if (item.order === order) {
              const updatedItem = { ...item };
              updatedItem['docTitle'] = value;
              if (updatedItem?.id) {
                updatedItem.actionType = ActionType.UPDATE;
              }
              return updatedItem;
            }
            return item;
          });
          setTheUpdateList(updatedList);
        } else {
          const copyOfExistingList = [...localList];
          const updatedList = copyOfExistingList.map((item) => {
            if (item.order === order) {
              if (value?.file) {
                item.file = value?.file ?? null;
              }
              if (value?.basePath) {
                item.basePath = value?.basePath ?? '';
              }
              if (value?.publicUrl) {
                item.publicUrl = value?.publicUrl ?? '';
              }
              if (value?.fileName) {
                item.fileName = value?.fileName ?? '';
              }
              if (value?.localError !== undefined) {
                item.localError = value?.localError ?? '';
              }
              if (value?.uploadType) {
                item.uploadType = value.uploadType;
              }
              item.isUploading = value.isUploading ?? false;
            }
            return item;
          });
          setTheUpdateList(updatedList);
        }
      }
    },
    [localList],
  );

  const onChange = useCallback(
    (e: any, order: number) => {
      e.preventDefault();
      let files;
      if (e.dataTransfer) {
        files = e.dataTransfer.files;
      } else if (e.target) {
        files = e.target.files;
      }
      const fileSizeInMb = files[0].size / 10 ** 6;
      if (fileSizeInMb <= MAX_FILE_UPLOAD_SIZE) {
        handleContentChange(
          {
            file: files[0],
            fileName: getParsedFileName(files[0]?.name),
            localError: '',
            isUploading: false,
          },
          order,
        );
      } else {
        handleContentChange(
          {
            file: null,
            localError: `Maximum file size allowed is less then ${MAX_FILE_UPLOAD_SIZE}mb, Current file size is ${fileSizeInMb.toFixed(
              2,
            )} Mb`,
            isUploading: false,
          },
          order,
        );
      }
    },
    [handleContentChange],
  );

  const checkIfUploadIsNeeded = useCallback(
    (order: number) => {
      const foundElement = updatedSortedList?.find(
        (one) => one.order === order && one.publicUrl,
      );
      if (foundElement && JSON.stringify(foundElement) !== JSON.stringify({}))
        return false;
      return true;
    },
    [updatedSortedList],
  );

  return (
    <>
      {updatedSortedList?.map((one, index) => (
        <div key={String(one.order)}>
          <Row>
            <Col md={4}>
              <Input
                name={`docTitle${one.order}`}
                errors={showErrorMessage}
                register={register}
                disabled={disabled}
                onChange={(content: string) => {
                  handleContentChange(content, one.order);
                }}
                value={one.docTitle}
                label="Document Name"
                type="text"
                placeholder="Document Name"
                hoverTitle={
                  mappedInfoDescription.ASSET_CREATION_INFO.ATTACH_DOCUMENTS
                    .DOCUMENT_TITLE
                }
                required={true}
              />
            </Col>
            <Col md={6}>
              <Form.Group className="form-group" controlId="productImages">
                <div className="custom-file-upload">
                  <input
                    className="c-pointer"
                    name={'file'}
                    disabled={disabled || !!one.publicUrl}
                    type="file"
                    placeholder={'Upload Document'}
                    onChange={(e) => onChange(e, one.order)}
                    required={false}
                    // isEvent={true}
                  />
                  <Input
                    className="c-pointer"
                    label={'Upload Document'}
                    name={`fileName${one.order}`}
                    value={one.fileName}
                    disabled={disabled || !!one.publicUrl}
                    type="text"
                    readOnly={true}
                    placeholder={'Select File'}
                    required={true}
                    hoverTitle={
                      mappedInfoDescription.ASSET_CREATION_INFO.ATTACH_DOCUMENTS
                        .DOCUMENT_UPLOAD_TITLE
                    }
                  />
                  {checkIfUploadIsNeeded(one.order) && (
                    <Button
                      disabled={disabled}
                      variant="outline-primary"
                      onClick={(e: any) => handleUpload(e, one.order)}
                    >
                      Upload
                    </Button>
                  )}
                </div>
                {one?.localError?.length ? (
                  <p className="text-danger mt--30">{one.localError}</p>
                ) : (
                  showErrorMessage &&
                  showErrorMessage[`fileName${one.order}`] && (
                    <p className="text-danger mt--30">
                      {showErrorMessage[
                        `fileName${one.order}`
                      ]?.message?.toString()}
                    </p>
                  )
                )}
              </Form.Group>
            </Col>
            <Col md={2}>
              <Manipulation
                index={one.order}
                handleAddSection={handleAddSection}
                handleRemove={handleRemove}
                wantDelete={true}
                wantAdd={isAdd}
              />
            </Col>
          </Row>
          {updatedSortedList.length - 1 !== index && (
            <div className="divider" />
          )}
        </div>
      ))}
    </>
  );
}

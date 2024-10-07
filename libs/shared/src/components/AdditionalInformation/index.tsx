import { Col, Row } from '@/React-Bootstrap';
import { useCallback, useEffect, useMemo, useState } from 'react';

import { ActionType } from '@/types';
import { AssetDynamicSectionTypes } from '@/features/vendor/types';
import Input from '@/elements/Input';
import { MAX_NUMBER_OF_DYNAMIC_SECTION } from 'constants/config';
import Manipulation from '../Manipulation';
import TextEditor from '@/elements/TextEditor';
import { mappedInfoDescription } from 'constants/static';

interface AdditionalInformationProps {
  errors: any;
  register: any;
  disabled?: boolean;
  getValues(name: string): AssetDynamicSectionTypes[];
  setValue(name: string, content: any): void;
  previousList?: AssetDynamicSectionTypes[];
}

type keysForFunctionCall = 'title' | 'description';

export default function AdditionalInformation({
  register,
  errors,
  disabled = false,
  previousList,
  setValue,
  getValues,
}: AdditionalInformationProps) {
  const [localList, setLocalList] = useState<AssetDynamicSectionTypes[]>();
  const [showErrorMessage, setShowErrorMessage] = useState({});

  const isDelete = useMemo(() => {
    if (!localList) return false;
    if (localList.length === 0) return false;
    const copyOfList = [...localList];
    const updatedList = copyOfList.filter(
      (one) => one.actionType !== ActionType.DELETE,
    );
    if (updatedList.length <= 1) return false;
    return true;
  }, [localList]);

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

  const setTheUpdateList = (list: AssetDynamicSectionTypes[]) => {
    if (list.length) {
      setLocalList(list);
      setValue('sections', list);
      list.map((item) => {
        setValue(`title${item.order}`, item.title);
      });
    }
  };

  useEffect(() => {
    if (previousList && previousList.length !== 0) {
      setTheUpdateList(previousList);
    } else if (!localList || localList?.length === 0) {
      setTheUpdateList([
        {
          order: 1,
          title: '',
          description: '',
          actionType: ActionType.CREATE,
        },
      ]);
    }
  }, [previousList]);

  const handleAddSection = useCallback(
    (afterOrder: number) => {
      if (localList) {
        const value = {
          order: afterOrder + 1,
          title: '',
          description: '',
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

  const handleContentChange = useCallback(
    (name: keysForFunctionCall, value: string, order: number) => {
      if (localList && localList.length) {
        const copyOfExistingList = [...localList];
        const updatedList = copyOfExistingList.map((item) => {
          if (item.order === order) {
            const updatedItem = { ...item };
            updatedItem[name] = value;
            if (updatedItem?.id) {
              updatedItem.actionType = ActionType.UPDATE;
            }
            return updatedItem;
          }
          return item;
        });
        setTheUpdateList(updatedList);
      }
    },
    [localList],
  );

  useEffect(() => {
    if (errors.sections?.message) {
      setShowErrorMessage({
        [`title1`]: { message: errors.sections.message },
        [`description1`]: { message: errors.sections.message },
      });
    } else if (errors.sections?.length) {
      const listOfItem = getValues('sections');
      let errosToSet = {};
      for (let i = 0; i < errors?.sections?.length || 0; i++) {
        if (errors.sections[i]) {
          errosToSet = {
            ...errosToSet,
            [`title${listOfItem[i].order}`]: errors.sections[i].title,
            [`description${listOfItem[i].order}`]:
              errors.sections[i].description,
          };
        }
      }
      setShowErrorMessage(errosToSet);
    } else {
      setShowErrorMessage({});
    }
  }, [errors?.sections, errors?.sections?.message]);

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

  return (
    <>
      {updatedSortedList?.map((one, index) => (
        <div key={String(one.order)}>
          <Row>
            <Col md={4}>
              <Input
                name={`title${one.order}`}
                label="Section Title"
                type="text"
                onChange={(content: string) => {
                  handleContentChange('title', content, one.order);
                }}
                placeholder="Enter Title"
                errors={showErrorMessage}
                register={register}
                hoverTitle={
                  mappedInfoDescription.ASSET_CREATION_INFO.ADDITIONAL_INFO
                    .TITLE
                }
                disabled={disabled}
                required={true}
              />
            </Col>
            <Col md={10}>
              <TextEditor
                handleContentChange={(_, content) => {
                  handleContentChange('description', content, one.order);
                }}
                label="Section Description"
                defaultValue={one.description}
                name={`description${one.order}`}
                errors={showErrorMessage}
                hoverTitle={
                  mappedInfoDescription.ASSET_CREATION_INFO.ADDITIONAL_INFO
                    .DESCRIPTION
                }
                required={true}
                disabled={disabled}
              />
            </Col>
            <Col md={2}>
              <Manipulation
                index={one.order}
                handleAddSection={handleAddSection}
                handleRemove={handleRemove}
                wantDelete={isDelete}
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

import { ActionType, Updateble } from 'types';
import { Col, Row } from '@/React-Bootstrap';
import React, { useCallback, useEffect, useState } from 'react';

import Manipulation from '@/components/Manipulation';

export interface Order extends Updateble {
  order: number;
}
interface listOfElements<T> extends Order {}

interface RepeatableChildProp<T> {
  children: React.ReactElement;
  listOfElements?: listOfElements<T>[];
  setListOfElements?(item: T[]): void;
  disabled?: boolean;
  md?: number;
  isAllCanManupulate?: boolean;
}

export default function RepeatableChild<T>({
  children,
  setListOfElements,
  listOfElements,
  disabled = false,
  md = 2,
  isAllCanManupulate = true,
}: RepeatableChildProp<T>) {
  const [outputElement, setOutputElement] = useState<listOfElements<T>[]>([
    {
      order: 1,
      actionType: ActionType.CREATE,
    },
  ]);
  const [wantDelete, setWantDelete] = useState(false);

  useEffect(() => {
    if (outputElement.length === 1) {
      setWantDelete(false);
    } else {
      setWantDelete(true);
    }
  }, [outputElement]);

  const [numOfChild, setNumOfChild] = useState<number>(1);

  useEffect(() => {
    if (
      listOfElements?.length &&
      JSON.stringify(listOfElements) !== JSON.stringify(outputElement)
    ) {
      setOutputElement(listOfElements);
    }
  }, [listOfElements, outputElement]);

  useEffect(() => {
    if (
      outputElement &&
      outputElement.length > 1 &&
      outputElement.length > numOfChild
    ) {
      setNumOfChild(outputElement.length);
    }
  }, [outputElement]);

  const handleAddSection = useCallback(
    (index: number) => {
      const elementToAdd = {
        order: index + 1,
        actionType: ActionType.CREATE,
      };
      const newUpdatedList = [...outputElement].map((item) => {
        if (Number(item?.order) >= index + 1) {
          const newElement = { ...item, order: Number(item?.order) + 1 };
          return newElement;
        }
        return item;
      });
      const finalList = [...newUpdatedList, elementToAdd].sort(
        (a, b) => Number(a?.order) - Number(b?.order),
      );
      setOutputElement(finalList);
      if (setListOfElements) {
        setListOfElements(finalList as T[]);
      }
    },
    [outputElement],
  );

  const handleRemove = useCallback(
    (index: number) => {
      const newUpdatedList = [...outputElement].map((item) => {
        if (item.order === index) {
          const newElement = { ...item };
          if (newElement.id) {
            newElement.actionType = ActionType.DELETE;
            return newElement;
          }
          return null;
        } else if (Number(item.order) >= index + 1) {
          const newElement = { ...item, order: Number(item.order) - 1 };
          if (newElement.id) {
            newElement.actionType = ActionType.UPDATE;
          }
          return newElement;
        }
        return item;
      });

      const finalList = newUpdatedList.filter((item) => item !== null);
      setOutputElement(finalList as listOfElements<T>[]);
      if (setListOfElements) {
        setListOfElements(finalList as T[]);
      }
    },
    [outputElement],
  );

  return outputElement?.map((item, index) => (
    <div key={index}>
      {item.actionType !== ActionType.DELETE && (
        <>
          <Row>
            {React.cloneElement(children, {
              index: item.order ?? index,
              item: item,
              setOutputElement: setOutputElement,
            })}
            <Col md={md} className="position-relative">
              {!disabled &&
                (isAllCanManupulate || numOfChild - 1 === index) && (
                  <Manipulation
                    index={item.order ?? index}
                    handleAddSection={handleAddSection}
                    handleRemove={handleRemove}
                    wantDelete={wantDelete}
                  />
                )}
            </Col>
          </Row>
          {numOfChild - 1 !== index && <div className="divider" />}
        </>
      )}
    </div>
  ));
}

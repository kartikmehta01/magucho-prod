'use client';

import Button from 'react-bootstrap/Button';
import { Form } from '@/React-Bootstrap';
import Modal from 'react-bootstrap/Modal';
import { useCallback, useEffect, useState } from 'react';
import { OptionsProps, OptionsPropsWithElement } from '@/elements/Select';
import Link from 'next/link';
import React from 'react';

interface Props {
  readonly open: boolean;
  readonly disabled?: boolean;
  readonly title: string;
  readonly content: string;
  NoButtonText?: string;
  YesButtonText?: string;
  onYes?(): void;
  onClose?(): void;
  setIsChecked?(val?: boolean): void;
  onNoClick?(): void;
  checkList?: string[] | OptionsPropsWithElement[];
  listOfLinks?: OptionsProps[];
  className?: string;
  note?: string;
  noteClassName?: string;
  ReactElement?: React.ReactNode;
}
const ConfirmationModal: React.FC<Props> = ({
  open,
  title,
  content,
  onYes,
  NoButtonText,
  onNoClick,
  YesButtonText,
  checkList,
  disabled = false,
  onClose,
  className = '',
  ReactElement,
  listOfLinks,
  note,
  noteClassName,
  setIsChecked,
}: Props) => {
  const [checked, setChecked] = useState<string[]>([]);

  const handleClose = useCallback(() => {
    if (onClose) {
      onClose();
    }
    if (checkList?.length) {
      setChecked([]);
    }
  }, [onClose, checkList, setChecked]);
  useEffect(() => {
    setChecked([]);
  }, [open]);
  useEffect(() => {
    if (
      checked?.length &&
      checkList?.length &&
      checked?.length === checkList?.length &&
      setIsChecked
    ) {
      setIsChecked(true);
    } else if (setIsChecked) {
      setIsChecked(false);
    }
  }, [checked]);
  return (
    <Modal
      show={open}
      onHide={handleClose}
      className={`${className ?? 'modal-xl'}`}
      centered
    >
      <Modal.Header>
        <Modal.Title className="mb-0">{title}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <div className="confirmation-checklist-container">
          <p>{content}</p>
          {note && (
            <p
              className={`${
                noteClassName ? noteClassName : 'text-danger'
              } mt-2 mb-1`}
            >
              {note}
            </p>
          )}
          {ReactElement && ReactElement}

          {checkList &&
            checkList?.length > 0 &&
            checkList.map((item: OptionsPropsWithElement | string, index) => (
              <Form.Check
                key={
                  typeof item === 'object' ? item.value + index : item + index
                }
                label={typeof item === 'object' ? item.label : item}
                value={typeof item === 'object' ? item?.value : item}
                id={`inline-checkbox-${index}`}
                onClick={() => {
                  if (
                    checked.includes(
                      typeof item === 'object' ? item.value : item,
                    )
                  ) {
                    setChecked((pre) =>
                      pre.filter(
                        (one) =>
                          one !==
                          (typeof item === 'object' ? item.value : item),
                      ),
                    );
                  } else {
                    setChecked((pre) => [
                      ...pre,
                      typeof item === 'object' ? item.value : item,
                    ]);
                  }
                }}
                type="checkbox"
              />
            ))}
        </div>
        {listOfLinks &&
          listOfLinks?.length > 0 &&
          listOfLinks.map((item, index) => (
            <div key={index + item.label}>
              <p>
                {item?.label}
                {'. '}
                <Link href={item.value}>Click Here</Link>
              </p>
            </div>
          ))}
      </Modal.Body>
      <Modal.Footer>
        <Button
          variant="outline-primary"
          className="modal-btn me-3"
          onClick={onNoClick ? onNoClick : handleClose}
        >
          {NoButtonText ?? 'No'}
        </Button>
        {onYes && (
          <Button
            className="modal-btn"
            disabled={
              disabled
                ? disabled
                : checkList?.length
                  ? checkList?.length !== checked?.length
                  : false
            }
            onClick={onYes}
          >
            {YesButtonText ?? 'Yes'}
          </Button>
        )}
      </Modal.Footer>
    </Modal>
  );
};

export default ConfirmationModal;

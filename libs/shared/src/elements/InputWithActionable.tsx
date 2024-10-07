/* eslint-disable @nx/enforce-module-boundaries */
import { FieldErrors } from 'react-hook-form';
import Input from './Input';
import Icon from '@/components/Icon';
import { useCallback, useEffect, useState } from 'react';

export interface InputWithActionableProps {
  name: string;
  label?: string;
  type: string;
  placeholder?: string;
  errors?: FieldErrors;
  register?: any;
  defaultValue?: string | number | null;
  required: boolean;
  disabled?: boolean;
  showActions?: boolean;
  handleSaveCallback?: () => void;
  onEditClick?: () => void;
  onCancel?: () => void;
  prevValue?: string | number | null;
  setValue?(value: any): void;
  getValues?(name: any): any;
  externalError?: string;
  hoverTitle?: string;
  value?: any;
  isEdit?: boolean;
  showSaveDelete?: boolean;
  setExternalError?: React.Dispatch<React.SetStateAction<string>>;
}

export default function InputWithActionable({
  name,
  label = '',
  type,
  placeholder = '',
  errors,
  register,
  required = false,
  disabled,
  defaultValue,
  handleSaveCallback,
  onCancel,
  onEditClick,
  hoverTitle,
  setValue,
  prevValue,
  externalError,
  setExternalError,
  getValues,
  showActions = false,
  isEdit = false,
  showSaveDelete = true,
  value,
}: InputWithActionableProps) {
  const [isEditBtn, setIsEditBtn] = useState<boolean>(isEdit);
  useEffect(() => {
    if (setValue && defaultValue) {
      setValue(defaultValue);
    }
  }, [setValue, defaultValue]);

  const checkIfMatched = useCallback(() => {
    if (
      getValues &&
      typeof prevValue === 'number' &&
      prevValue === parseFloat(getValues(name))
    ) {
      setIsEditBtn(false);
    } else if (
      getValues &&
      typeof prevValue === 'string' &&
      prevValue === getValues(name)
    ) {
      setIsEditBtn(false);
    }
  }, [prevValue, getValues, name]);

  const saveDetails = useCallback(() => {
    if (handleSaveCallback) {
      checkIfMatched();
      handleSaveCallback();
      setIsEditBtn(false);
    }
  }, [handleSaveCallback, checkIfMatched]);

  useEffect(() => {
    if (getValues && prevValue === getValues(name)) {
      setIsEditBtn(false);
    }
  }, [prevValue, getValues, name]);

  const onEditBtnClick = useCallback(() => {
    if (onEditClick) {
      onEditClick();
    }
    if (isEditBtn) {
      saveDetails();
      return;
    }
    setIsEditBtn(!isEditBtn);
  }, [isEditBtn, saveDetails, onEditClick]);

  const onCloseBtnClick = useCallback(() => {
    if (isEditBtn) {
      setValue && setValue(prevValue);
      setExternalError && setExternalError('');
    }
    onCancel && onCancel();
    setIsEditBtn(!isEditBtn);
  }, [setExternalError, isEditBtn, prevValue, setValue, onCancel]);

  useEffect(() => {
    if (!prevValue) {
      return;
    }
    checkIfMatched();
  }, [prevValue, checkIfMatched]);

  useEffect(() => {
    setIsEditBtn(isEdit);
  }, [isEdit]);

  return (
    <div className="input-with-action-container">
      <Input
        hoverTitle={hoverTitle}
        name={name}
        label={label}
        type={type}
        placeholder={placeholder}
        disabled={!isEditBtn || disabled}
        errors={errors}
        defaultValue={defaultValue}
        {...(value !== undefined && { value: value })}
        register={register}
        required={required}
        externalError={externalError}
      />
      {prevValue !== undefined && (!disabled || showActions) && (
        <div className="action-container-input">
          {isEditBtn && showSaveDelete && (
            <>
              <div className="action-item" onClick={onEditBtnClick}>
                <Icon name={'done'} height={18} width={18} />
              </div>
              <div className="action-item" onClick={onCloseBtnClick}>
                <Icon name={'close'} height={18} width={18} />
              </div>
            </>
          )}
          {!isEditBtn && (
            <div className="action-item" onClick={onEditBtnClick}>
              <Icon name={'EDIT'} height={18} width={18} />
            </div>
          )}
        </div>
      )}
    </div>
  );
}

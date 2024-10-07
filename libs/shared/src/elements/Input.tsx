'use client';

import { Badge, Form } from '@/React-Bootstrap';
import { EYECLOSE, EYEOPEN, INFO } from '@/assets/images';
import { GetFormatedDate, getNestedErrorMessage } from 'lib/helper/functional';
import React, { useCallback, useEffect, useState } from 'react';

import CustomImage from 'elements/ImageWithPlaceholder';
import { FieldErrors } from 'react-hook-form';
import ImageWithPlaceholder from '@/elements/ImageWithPlaceholder';
import { NUMBER } from 'constants/number';
import { VERIFIED } from '@/assets/images';

export interface InputProps {
  name: string;
  label?: string;
  type: string;
  setValue?(name: string, value: any, index?: number): void;
  getValues?(name: string): any;
  placeholder?: string;
  errors?: FieldErrors;
  register?: any;
  ref?: any;
  isFutureDatesDisabled?: boolean;
  className?: string;
  defaultValue?: string | number | null;
  value?: string | number | null;
  onChange?(content: string | number | Date): void;
  onClick?(): void;
  onBlur?(): void;
  index?: number;
  hoverTitle?: string;
  externalError?: string;
  preText?: string;
  postText?: string;
  disabled?: boolean;
  isEvent?: boolean;
  isPasswordOpen?: boolean;
  contentEditable?: boolean;
  required: boolean;
  isEmailVerified?: boolean;
  readOnly?: boolean;
  isNested?: boolean;
  maxDate?: moment.Moment;
  minDate?: moment.Moment;
  min?: number | string;
  max?: number | string;
  inputClassName?: string;
  onInput?(content: string | number | Date): void;
  keyDownFunction?: (e: any, content: string | number | Date) => void;
  onPaste?: (e: any) => void;
  onCopy?: (e: any) => void;
  focus?: boolean;
  autoComplete?: boolean;
}

const Input = React.forwardRef<
  HTMLInputElement,
  React.PropsWithChildren<InputProps>
>(
  (
    {
      name,
      label = '',
      type,
      placeholder = '',
      errors,
      maxDate,
      minDate,
      contentEditable,
      register,
      min,
      externalError = '',
      isEvent = false,
      isPasswordOpen = false,
      max,
      required = false,
      className = '',
      defaultValue,
      isNested = false,
      value,
      disabled = false,
      readOnly = false,
      onChange,
      hoverTitle,
      preText,
      postText,
      isEmailVerified = false,
      onInput,
      keyDownFunction,
      onClick,
      onBlur,
      focus,
      inputClassName,
      autoComplete = true,
      onPaste,
      onCopy,
    },
    ref,
  ) => {
    const [isHovered, setIsHovered] = useState<boolean>(false);
    const [showPassword, setShowPassword] = useState<boolean>(isPasswordOpen);
    const [inputPasswordType, setInputPasswordType] = useState<string>(type);
    if (type === 'Date' && defaultValue) {
      defaultValue = GetFormatedDate(defaultValue.toString(), true) as string;
    }

    useEffect(() => {
      if (type === 'password' && showPassword) {
        setInputPasswordType('text');
      } else if (type === 'password') {
        setInputPasswordType('password');
      }
    }, [type, showPassword]);

    const updatedOnBlur = useCallback(() => {
      if (onBlur) {
        onBlur();
      }
      if (type === 'password') {
        setShowPassword(false);
      }
    }, [type]);

    return (
      <Form.Group className={`form-group ${className}`} controlId={name}>
        {((name === 'email' && isEmailVerified) || label || hoverTitle) && (
          <div className="label-meta-container">
            <Form.Label>
              {name === 'email' && isEmailVerified ? (
                <span className="label-left">
                  {label}
                  {required && label && (
                    <span className="text-danger ml-1">* </span>
                  )}

                  <Badge bg="success">
                    <CustomImage
                      src={VERIFIED}
                      alt="Verified"
                      width={13}
                      height={13}
                    />
                    VERIFIED
                  </Badge>
                </span>
              ) : (
                `${label}`
              )}
            </Form.Label>
            {!isEmailVerified && required && label && (
              <span className="text-danger ml-1">* </span>
            )}
            {hoverTitle && (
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
                {isHovered && <div className="hover-div">{hoverTitle}</div>}
              </div>
            )}
          </div>
        )}

        <Form.Control
          autoComplete={autoComplete ? undefined : 'off'}
          className={
            preText || postText
              ? 'form-control-bottom-line'
              : inputClassName
                ? inputClassName
                : ''
          }
          {...(onClick && {
            onClick: () => {
              onClick();
            },
          })}
          onWheel={(e: any) =>
            type === 'number' ? e.target?.blur() : undefined
          }
          type={type === 'password' ? inputPasswordType : type}
          onBlur={updatedOnBlur}
          disabled={disabled}
          placeholder={placeholder}
          {...(register && register(name))}
          contentEditable={contentEditable}
          {...(!value &&
            defaultValue !== undefined && { defaultValue: defaultValue })}
          {...(value !== undefined && { value: value })}
          {...(keyDownFunction && {
            onKeyDown: (e: any) => {
              keyDownFunction && keyDownFunction(e, e.target.value);
            },
          })}
          {...(onChange && {
            onChange: (e: any) => {
              const valueToPass = isEvent ? e : e.target.value;
              if (onChange) {
                onChange(valueToPass);
              }
            },
          })}
          max={
            type === 'date'
              ? maxDate
                ? maxDate?.format('YYYY-MM-DD')
                : undefined
              : type === 'number'
                ? max !== undefined
                  ? max
                  : NUMBER.TEN_MILLION
                : type === 'month'
                  ? max
                  : undefined
          }
          min={
            type === 'date'
              ? minDate
                ? minDate?.format('YYYY-MM-DD')
                : undefined
              : type === 'number'
                ? min !== undefined
                  ? min
                  : NUMBER.ZERO
                : type === 'month'
                  ? min
                  : undefined
          }
          {...(ref && { ref: ref })}
          {...(focus && { autoFocus: true })}
          {...(type === 'text' && { minLength: min })}
          {...(type === 'text' && { maxLength: max })}
          readOnly={readOnly}
          {...(onInput && {
            onInput: (e: any) => {
              if (onInput) {
                onInput(e.target.value);
              }
            },
          })}
          {...(onPaste && {
            onPaste: (e: any) => {
              if (onPaste) {
                onPaste(e);
              }
            },
          })}
          {...(onCopy && {
            onCopy: (e: any) => {
              if (onCopy) {
                onCopy(e);
              }
            },
          })}
        />
        {isNested && errors ? (
          <p className="text-danger mt-2">
            {getNestedErrorMessage(errors, name)}
          </p>
        ) : externalError?.length ? (
          <p className="text-danger mt-2">{externalError}</p>
        ) : (
          errors &&
          errors[name] && (
            <p className="text-danger mt-2">
              {errors[name]?.message?.toString()}
            </p>
          )
        )}
        {type === 'password' && (
          <ImageWithPlaceholder
            src={showPassword ? EYEOPEN : EYECLOSE}
            alt="Show"
            width={18}
            height={18}
            className="icon c-pointer"
            onClick={() => setShowPassword(!showPassword)}
          />
        )}
      </Form.Group>
    );
  },
);

export default Input;

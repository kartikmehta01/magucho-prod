'use client';

import { memo, ReactNode, useState } from 'react';

import { FieldErrors } from 'react-hook-form';
import { Form } from '@/React-Bootstrap';
import { INFO } from '@/assets/images';
import ImageWithPlaceholder from '@/elements/ImageWithPlaceholder';

export interface OptionsProps {
  label: string;
  value: string;
}
export interface OptionsPropsWithElement {
  label: string | React.ReactNode;
  value: string;
}

export interface SelectProps {
  name: string;
  label?: string;
  ariaLabel?: string;
  options: OptionsProps[];
  errors?: FieldErrors;
  register?: any;
  isEvent?: boolean;
  className?: string;
  defaultValue?: string | null;
  value?: string | null;
  hoverTitle?: string;
  disabled?: boolean;
  disabledOption?: string;
  required: boolean;
  onChange?(content: string | number | Date): void;
}

const Select = ({
  name,
  label = '',
  ariaLabel = 'select',
  options,
  errors,
  disabled,
  required = false,
  isEvent = false,
  register,
  className = '',
  value,
  defaultValue,
  hoverTitle,
  disabledOption = '',
  onChange,
}: SelectProps) => {
  const [isHovered, setIsHovered] = useState<boolean>(false);

  return (
    <Form.Group className={`form-group ${className}`} controlId={name}>
      <div className="label-meta-container">
        <Form.Label>{label}</Form.Label>
        {required && <span className="text-danger ml-1">* </span>}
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
      <Form.Select
        disabled={disabled}
        aria-label={ariaLabel}
        {...(register && register(name))}
        value={value}
        defaultValue={defaultValue}
        {...(onChange && {
          onChange: (e: any) => {
            const valueToPass = isEvent ? e : e.target.value;
            if (onChange) {
              onChange(valueToPass);
            }
          },
        })}
      >
        {options.map((item) => (
          <option
            value={item.value}
            key={item.label}
            disabled={disabledOption === item.value}
          >
            {item.label}
          </option>
        ))}
      </Form.Select>
      {errors && errors[name] && (
        <p className="text-danger mt-2">{errors[name]?.message?.toString()}</p>
      )}
    </Form.Group>
  );
};

export default Select;

import { memo, useState } from 'react';

import { FieldErrors } from 'react-hook-form';
import { Form } from '@/React-Bootstrap';
import { INFO } from '@/assets/images';
import ImageWithPlaceholder from '@/elements/ImageWithPlaceholder';
import { generateLabel } from '@/features/Booking/constant/static';

export interface TextAreaProps {
  name: string;
  label: string;
  type: string;
  row: number;
  setValue?(name: string, value: any): void;
  getValues?(name: string): any;
  placeholder?: string;
  errors?: FieldErrors;
  register?: any;
  className?: string;
  defaultValue?: string | number | null;
  value?: string | number | null;
  onChange?(content: string | number | Date): void;
  index?: number;
  disabled?: boolean;
  isEvent?: boolean;
  required: boolean;
  contentEditable?: boolean;
  hoverTitle?: string;
  date?: string | Date;
}

const TextArea = ({
  name,
  label,
  type,
  placeholder = '',
  errors,
  disabled,
  required = false,
  isEvent = false,
  row,
  value,
  hoverTitle,
  contentEditable,
  register,
  className = '',
  defaultValue,
  onChange,
  date,
}: TextAreaProps) => {
  const [isHovered, setIsHovered] = useState<boolean>(false);
  return (
    <Form.Group className={`form-group ${className}`} controlId={name}>
      {label && (
        <Form.Label className={date ? 'flex-label' : ''}>
          <span>{label}</span>
          <span>{date && generateLabel(date)}</span>
        </Form.Label>
      )}
      {required && <span className="text-danger mt-2">* </span>}
      {hoverTitle && (
        <div
          style={{ border: 'none' }}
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
            data-toggle="tooltip"
            data-placement="top"
            title={hoverTitle}
          />
          {isHovered && <div className="hover-div">{hoverTitle}</div>}
        </div>
      )}
      <Form.Control
        as="textarea"
        type={type}
        rows={row}
        placeholder={placeholder}
        {...(register && register(name))}
        disabled={disabled}
        contentEditable={contentEditable}
        defaultValue={defaultValue}
        value={value}
        {...(onChange && {
          onChange: (e: any) => {
            const valueToPass = isEvent ? e : e.target.value;
            if (onChange) {
              onChange(valueToPass);
            }
          },
        })}
      />
      {errors && errors[name] && (
        <p className="text-danger mt-2">{errors[name]?.message?.toString()}</p>
      )}
    </Form.Group>
  );
};

export default TextArea;

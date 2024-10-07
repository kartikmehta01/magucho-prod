import { Dispatch, SetStateAction, memo, useState } from 'react';
import { Dropdown, Form } from '@/React-Bootstrap';

import { FieldErrors } from 'react-hook-form';
import { INFO } from '@/assets/images';
import ImageWithPlaceholder from '@/elements/ImageWithPlaceholder';
import { TagsView } from '@/components/Filters/AssetsFilter';
import { shortenPara } from 'lib/helper/functional';

export interface MultiSelectProps {
  name: string;
  placeholder: string;
  options: TagsView[];
  errors?: FieldErrors;
  register: any;
  getValues(name: string): [];
  label: string;
  disabled?: boolean;
  required: boolean;
  className?: string;
  hoverTitle?: string;
  placeholderChanged?: Dispatch<SetStateAction<boolean>>;
}

const MultiSelect = ({
  name,
  placeholder,
  options,
  errors,
  label,
  disabled = false,
  register,
  required,
  className = '',
  hoverTitle,
  placeholderChanged,
}: MultiSelectProps) => {
  const [isHovered, setIsHovered] = useState<boolean>(false);
  return (
    <Form.Group className={`form-group ${className}`} controlId={name}>
      <div>
        <Form.Label>{label}</Form.Label>
        {required && <span className="text-danger mt-2">* </span>}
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
      <Dropdown className="form-select p-0">
        <Dropdown.Toggle
          className="multiselect-default-dropdown"
          id="dropdown-autoclose-true"
        >
          {shortenPara(placeholder, 40)}
        </Dropdown.Toggle>

        <Dropdown.Menu className="w-full">
          {options.map((item) => (
            <Form.Check
              key={item.label}
              disabled={disabled}
              label={item.label}
              value={item.value}
              id={`inline-checkbox-${item.value}`}
              type="checkbox"
              onClick={() => {
                if (placeholderChanged) {
                  placeholderChanged(true);
                }
              }}
              {...register(name)}
            />
          ))}
        </Dropdown.Menu>
        {errors && errors[name] && (
          <p className="text-danger mt-2">
            {errors[name]?.message?.toString()}
          </p>
        )}
      </Dropdown>
    </Form.Group>
  );
};

export default MultiSelect;

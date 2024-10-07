import { memo, useState } from 'react';

import { FieldErrors } from 'react-hook-form';
import { Form } from '@/React-Bootstrap';
import { INFO } from '@/assets/images';
import ImageWithPlaceholder from '@/elements/ImageWithPlaceholder';
import Select from 'react-select';

export interface OptionsProps {
  label: string;
  value: string;
}
export interface SearchableOptionProps extends OptionsProps {
  isDisabled?: boolean;
}
export interface SearchableSelectProps {
  name: string;
  label?: string;
  options: SearchableOptionProps[];
  errors?: FieldErrors;
  className?: string;
  defaultValue?: SearchableOptionProps | null;
  hoverTitle?: string;
  placeholder?: string;
  disabled?: boolean;
  required: boolean;
  isNested?: boolean;
  isMulti?: boolean;
  onChange(content: string | number | Date): void;
  onInput?: (content: string) => void;
}

const SearchableSelect = ({
  name,
  label = '',
  options,
  errors,
  disabled,
  required = false,
  className = '',
  defaultValue,
  hoverTitle,
  placeholder,
  isMulti = false,
  isNested = false,
  onChange,
  onInput,
}: SearchableSelectProps) => {
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const getNestedErrorMessage = (errorObject: any, path: string) => {
    const keys = path.split('.');
    let currentObject = errorObject;

    for (const key of keys) {
      currentObject = currentObject[key];
      if (!currentObject) {
        break;
      }
    }

    return currentObject?.message?.toString() || '';
  };
  return (
    <Form.Group className={`form-group ${className}`} controlId={name}>
      <div className="label-meta-container">
        <Form.Label>{label}</Form.Label>
        {required && <span className="text-danger mt-2 ml-1">* </span>}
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
      <Select
        onInputChange={(e) => {
          if (onInput) onInput(e);
        }}
        options={options}
        isSearchable={true}
        placeholder={placeholder ?? ''}
        backspaceRemovesValue={true}
        isDisabled={disabled}
        value={defaultValue}
        isMulti={isMulti}
        onChange={(e: any) => onChange(e?.value)}
      />
      {isNested && errors ? (
        <p className="text-danger mt-2">
          {getNestedErrorMessage(errors, name)}
        </p>
      ) : (
        errors &&
        errors[name] && (
          <p className="text-danger mt-2">
            {errors[name]?.message?.toString()}
          </p>
        )
      )}
    </Form.Group>
  );
};

export default SearchableSelect;

import { GetFormatedDate, getNestedErrorMessage } from 'lib/helper/functional';
import { memo, useState } from 'react';

import ContactVerification from '@/features/ContactVerification';
import { FieldErrors } from 'react-hook-form';
import { Form } from '@/React-Bootstrap';
import { INFO } from '@/assets/images';
import ImageWithPlaceholder from '@/elements/ImageWithPlaceholder';

export interface PhoneInputProps {
  name: string;
  label?: string;
  type: string;
  options: { value: string; label: string }[];
  placeholder: string;
  errors?: FieldErrors;
  register?: any;
  className?: string;
  disabled?: boolean;
  isEvent?: boolean;
  required: boolean;
  isVerified?: boolean;
  defaultValue?: string | number | null;
  value?: string | number | null;
  onChange?(content: string | number | Date): void;
  setVerified?(val: boolean): void;
  setVerificationId?(val: string): void;
  handlePhoneVerifySuccess?(val: string): void;
  handleVerify?: () => void;
  canVerify?: boolean;
  isProfileUpdate?: boolean;
  isNested?: boolean;
  externalError?: string;
  isOnlyForPhoneVerification?: boolean;
  index?: number;
  min?: number;
  max?: number;
  hoverTitle?: string;
  phoneVerifyUrl?: string;
  verifyDisabled?: boolean;
}

const PhoneInput = ({
  name,
  label = '',
  type,
  options,
  placeholder,
  errors,
  canVerify,
  register,
  setVerified,
  disabled = false,
  isEvent = false,
  required,
  externalError,
  className = '',
  defaultValue,
  setVerificationId,
  handlePhoneVerifySuccess,
  isOnlyForPhoneVerification = false,
  value,
  onChange,
  hoverTitle,
  isNested,
  phoneVerifyUrl,
  max,
  verifyDisabled = false,
  isProfileUpdate = false,
}: PhoneInputProps) => {
  const [isHovered, setIsHovered] = useState<boolean>(false);
  if (type === 'Date' && defaultValue) {
    defaultValue = GetFormatedDate(defaultValue.toString(), true) as string;
  }
  const handleChange = (e: string) => {
    if (max && e.length === max + 1) {
      return e.substring(0, max);
    }
    if (!e) {
      return '';
    }
    let value = e.replace(/[^0-9]/g, '');
    return value;
  };
  return (
    <Form.Group className={`form-group ${className}`} controlId={name}>
      <div>
        <Form.Label>
          {canVerify !== undefined ? (
            <span className="label-left">
              {label} {required && <span className="text-danger mt-2">* </span>}
              <ContactVerification
                disabled={verifyDisabled}
                handlePhoneVerifySuccess={handlePhoneVerifySuccess}
                setVerificationId={setVerificationId}
                setVerified={setVerified}
                isOnlyForPhoneVerification={isOnlyForPhoneVerification}
                isVerified={canVerify}
                value={value ? value : defaultValue ? defaultValue : ''}
                customClassName="ms-2"
                phoneVerifyUrl={phoneVerifyUrl}
                isProfileUpdate={isProfileUpdate}
              />
            </span>
          ) : (
            <>
              {label}
              {required && <span className="text-danger mt-2">* </span>}
            </>
          )}
        </Form.Label>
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
      <div className="input-with-select phone-select-input">
        <Form.Select
          disabled={disabled}
          {...(register && register('countryCode'))}
        >
          {options.map((item, index) => (
            <option key={index} value={item.value ?? '+91'}>
              {item.label}
            </option>
          ))}
        </Form.Select>
        <Form.Control
          // pattern="[789][0-9]{9}"
          disabled={disabled}
          type={type}
          value={value}
          placeholder={placeholder}
          {...(register && register(name))}
          defaultValue={defaultValue}
          {...(onChange && {
            onChange: (e: any) => {
              let valueToPass = isEvent ? e : e.target.value;
              valueToPass = handleChange(valueToPass);
              if (onChange) {
                onChange(valueToPass);
              }
            },
          })}
        />
      </div>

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
    </Form.Group>
  );
};

export default PhoneInput;

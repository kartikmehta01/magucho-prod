import { Col, Form, Row } from '@/React-Bootstrap';

import { FieldErrors } from 'react-hook-form';
import { OptionsProps } from './Select';
import { TypeOfOgranisation } from '@/features/VendorCreation/types';
import { memo } from 'react';

export interface RadioOptionsProps {
  name: string;
  label: string;
  options: OptionsProps[];
  errors?: FieldErrors;
  register: any;
  className?: string;
  disabled: boolean;
  required: boolean;
  onChange?(name: TypeOfOgranisation | undefined): void;
}

const RadioOptions = ({
  name,
  label,
  options,
  errors,
  register,
  required = false,
  className = '',
  onChange,
  disabled,
}: RadioOptionsProps) => {
  return (
    <Form.Group className={`form-group ${className}`} controlId={name}>
      <Form.Label className='mb-3'>{label}</Form.Label>
      {required && <span className="text-danger mt-2">* </span>}
      <Row>
        {options.map((item) => (
          <Col key={item.value} md={4} xs={12}>
            <Form.Check
              disabled={disabled}
              label={item.label}
              {...(register && register(name))}
              type="radio"
              id={item.value}
              value={item.value}
              className="ps-0 check-twenty"
              {...(onChange && {
                onChange: (e: any) => {
                  if (onChange) {
                    onChange(item.value as TypeOfOgranisation);
                  }
                },
              })}
            />
          </Col>
        ))}
      </Row>
      {errors && errors[name] && (
        <p className="text-danger mt-2">{errors[name]?.message?.toString()}</p>
      )}
    </Form.Group>
  );
};

export default RadioOptions;

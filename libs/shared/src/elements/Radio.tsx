import { FieldErrors } from 'react-hook-form';
import { Form } from '@/React-Bootstrap';
import { memo } from 'react';

export interface RadioProps {
  name: string;
  label: string;
  id?: string;
  errors?: FieldErrors;
  onChange?: (id: string) => void;
  register?: any;
  className?: string;
  value?: string | number | boolean | null;
  disabled?: boolean;
  checked?: boolean;
  defaultChecked?: boolean;
  description?: string;
}

const Radio = ({
  name,
  label,
  id,
  errors,
  register,
  onChange,
  className = '',
  value,
  disabled = false,
  checked,
  defaultChecked,
  description,
}: RadioProps) => {
  return (
    <Form.Group className={`form-group ${className}`} controlId={name}>
      <div className="radio-container">
        <Form.Check
          disabled={disabled}
          label=""
          value={value}
          {...(checked !== undefined && { checked: checked })}
          {...(defaultChecked !== undefined && {
            defaultChecked: defaultChecked,
          })}
          id={id ?? `inline-radio-${value}`}
          type="radio"
          {...(register && register(name))}
          onChange={onChange}
          className="custom-radio"
        />
        <div className="radio-content">
          <label htmlFor={id ?? `inline-radio-${value}`} className="radio-label fw-medium mb-0">{label}</label>
          {description && <div className="radio-description text-muted small">{description}</div>}
        </div>
      </div>
      {errors && errors[name] && (
        <p className="text-danger mt-2">{errors[name]?.message?.toString()}</p>
      )}
    </Form.Group>
  );
};

export default memo(Radio); 
import { FieldErrors } from 'react-hook-form';
import { Form } from '@/React-Bootstrap';
import { memo } from 'react';

export interface CheckBoxProps {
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
}

const Checkbox = ({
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
}: CheckBoxProps) => {
  return (
    <Form.Group className={`form-group ${className}`} controlId={name}>
      <Form.Check
        disabled={disabled}
        label={label}
        value={value}
        {...(checked !== undefined && { checked: checked })}
        {...(defaultChecked !== undefined && {
          defaultChecked: defaultChecked,
        })}
        id={id ?? `inline-checkbox-${value}`}
        type="checkbox"
        {...(register && register(name))}
        onChange={onChange}
      />
      {errors && errors[name] && (
        <p className="text-danger mt-2">{errors[name]?.message?.toString()}</p>
      )}
    </Form.Group>
  );
};

export default Checkbox;

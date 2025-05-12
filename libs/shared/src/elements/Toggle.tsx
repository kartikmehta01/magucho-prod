import { FieldErrors } from 'react-hook-form';
import { Form } from '@/React-Bootstrap';
import { memo } from 'react';

export interface ToggleProps {
  name: string;
  label: string;
  id?: string;
  errors?: FieldErrors;
  onChange?: (checked: boolean) => void;
  register?: any;
  className?: string;
  value?: string | number | boolean | null;
  disabled?: boolean;
  checked?: boolean;
  defaultChecked?: boolean;
  description?: string;
}

const Toggle = ({
  name,
  label,
  id,
  errors,
  register,
  onChange,
  className = '',
  disabled = false,
  checked,
  defaultChecked,
  description,
}: ToggleProps) => {
  return (
    <Form.Group className={`form-group ${className}`} controlId={name}>
      <div className="toggle-container">
        <div className="d-flex align-items-center mb-1">
          <div className="toggle-switch me-3">
            <input
              type="checkbox"
              id={id ?? `toggle-${name}`}
              disabled={disabled}
              {...(checked !== undefined && { checked: checked })}
              {...(defaultChecked !== undefined && { defaultChecked: defaultChecked })}
              {...(register && register(name))}
              onChange={(e) => onChange && onChange(e.target.checked)}
            />
          </div>
          <div>
            <h5 className="section-title mb-0">{label}</h5>
            {description && <div className="toggle-description text-muted small">{description}</div>}
          </div>
        </div>
      </div>
      {errors && errors[name] && (
        <p className="text-danger mt-2">{errors[name]?.message?.toString()}</p>
      )}
    </Form.Group>
  );
};

export default memo(Toggle); 
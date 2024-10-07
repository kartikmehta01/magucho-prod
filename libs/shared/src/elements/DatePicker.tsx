import 'react-datepicker/dist/react-datepicker.css';

import DatePicker, { ReactDatePickerProps } from 'react-datepicker';

import { Form } from 'react-bootstrap';
import { ICustomDates } from '@/features/ui_v2/Schedule/types';
import React from 'react';

interface ISingleDatePickerProps
  extends Omit<ReactDatePickerProps, 'onChange' | 'selectsRange'> {
  onChange: (dates: [ICustomDates, ICustomDates] | ICustomDates) => void;
  label?: string;
  allowExternalOnChange?: boolean;
  color?: string;
  labelClassName?: string;
  externalError?: string;
}

const SingleDatePicker: React.FC<ISingleDatePickerProps> = ({
  onChange,
  label = ' ',
  allowExternalOnChange = false,
  color,
  labelClassName,
  externalError = '',
  ...props
}) => {
  const handleChange = (
    dates: ICustomDates | [ICustomDates, ICustomDates] | any,
  ): void => {
    if (allowExternalOnChange) {
      onChange(dates);
      return;
    }

    if (dates !== null) {
      onChange(dates);
    }
  };

  return (
    <>
      {label && (
        <Form.Label className={labelClassName ?? ''} style={{ color }}>
          {label}
        </Form.Label>
      )}
      <DatePicker
        dateFormat={'dd-MM-yyyy'}
        selectsRange={false}
        onChange={handleChange}
        {...props}
      />
      {externalError && <p className="text-danger mt-2">{externalError}</p>}
    </>
  );
};

export default SingleDatePicker;

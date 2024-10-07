import { ICustomDates } from '@/features/ui_v2/Schedule/types';
import React, { memo } from 'react';
import DatePicker, { ReactDatePickerProps } from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

interface IDateRangePickerProps
  extends Omit<ReactDatePickerProps, 'onChange' | 'selectsRange'> {
  startDate: ICustomDates;
  endDate: ICustomDates;
  onChange: (dates: [ICustomDates, ICustomDates] | ICustomDates) => void;
  selectsRange?: boolean;
}

const DateRangePicker: React.FC<IDateRangePickerProps> = ({
  startDate,
  endDate,
  onChange,
  selectsRange = true,
  ...props
}) => {
  const handleChange = (
    dates: ICustomDates | [ICustomDates, ICustomDates],
  ): void => {
    if (dates !== null) {
      onChange(dates);
    }
  };

  return (
    <DatePicker
      selectsRange={selectsRange}
      startDate={startDate}
      endDate={endDate}
      onChange={handleChange}
      {...props}
      inline
    />
  );
};

export default memo(DateRangePicker);

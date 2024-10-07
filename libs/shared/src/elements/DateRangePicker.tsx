import { Calendar } from 'react-multi-date-picker';
import { useRef } from 'react';

const DateRangePicker = () => {
  const calendarRef = useRef<HTMLDivElement>();

  return (
    <Calendar
      minDate={new Date()}
      numberOfMonths={2}
      disableMonthPicker
      disableYearPicker
      range
      ref={calendarRef}
    />
  );
};

export default DateRangePicker;

import DatePicker from '@/elements/DatePicker';
import { BookingPossibleFilters } from '@/features/Booking/types';
import { PlatformFilterMinDate } from 'constants/static';
import {
  getNewDate,
  GetUiFormatedDateAsset,
  isValidDate,
  oneYearFromToday,
} from 'lib/helper/functional';
import { useState } from 'react';
import { FieldErrors } from 'react-hook-form';

export default function BookingCustomFilter({
  filterValue,
  isScheduleFilter = false,
  setValue,
}: {
  filterValue: BookingPossibleFilters;
  register: any;
  errors?: FieldErrors;
  isScheduleFilter?: boolean;
  setValue?: any;
}) {
  const [scheduleStartDate, setScheduleStartDate] = useState<string | null>(
    GetUiFormatedDateAsset(filterValue.scheduleStartDate) ?? '',
  );
  const [bookingStartDate, setBookingStartDate] = useState<string | null>(
    GetUiFormatedDateAsset(filterValue.bookingStartDate) ?? '',
  );
  const [scheduleEndDate, setScheduleEndDate] = useState<string | null>(
    GetUiFormatedDateAsset(filterValue.scheduleEndDate) ?? '',
  );

  const [bookingEndDate, setBookingEndDate] = useState<string | null>(
    GetUiFormatedDateAsset(filterValue.bookingEndDate) ?? '',
  );
  return isScheduleFilter ? (
    <div className="header-with-btn booking-filter-date-header">
      <DatePicker
        label="Schedule Start Date"
        className="custom-style booking-date-filter"
        name={'scheduleStartDate'}
        required={false}
        placeholderText="DD-MM-YYYY"
        labelClassName="date-range-label-bookings"
        allowExternalOnChange={true}
        selected={scheduleStartDate ? getNewDate(scheduleStartDate) : null}
        onChange={(e: any) => {
          if (isValidDate(GetUiFormatedDateAsset(e)) || !e) {
            setScheduleStartDate(GetUiFormatedDateAsset(e));
            if (setValue) {
              setValue('scheduleStartDate', GetUiFormatedDateAsset(e));
            }
          }
        }}
        minDate={getNewDate(PlatformFilterMinDate)}
        maxDate={
          scheduleEndDate
            ? getNewDate(scheduleEndDate as string)
            : getNewDate(oneYearFromToday as string)
        }
        popperPlacement="top-start"
      />
      <DatePicker
        label="Schedule End Date"
        className="custom-style booking-date-filter endDate"
        name={'scheduleEndDate'}
        required={false}
        labelClassName="date-range-label-bookings mt-3 mb-2"
        placeholderText="DD-MM-YYYY"
        allowExternalOnChange={true}
        selected={scheduleEndDate ? getNewDate(scheduleEndDate) : null}
        onChange={(e: any) => {
          if (isValidDate(GetUiFormatedDateAsset(e)) || !e) {
            setScheduleEndDate(GetUiFormatedDateAsset(e));
            if (setValue) {
              setValue('scheduleEndDate', GetUiFormatedDateAsset(e));
            }
          }
        }}
        minDate={
          scheduleStartDate
            ? getNewDate(scheduleStartDate as string)
            : getNewDate(PlatformFilterMinDate)
        }
        popperPlacement="top-start"
      />
    </div>
  ) : (
    <div className="header-with-btn booking-filter-date-header">
      <DatePicker
        label="Booking Start Date"
        className="custom-style booking-date-filter"
        name={'bookingStartDate'}
        required={false}
        labelClassName="date-range-label-bookings"
        placeholderText="DD-MM-YYYY"
        allowExternalOnChange={true}
        selected={bookingStartDate ? getNewDate(bookingStartDate) : null}
        onChange={(e: any) => {
          if (isValidDate(GetUiFormatedDateAsset(e)) || !e) {
            setBookingStartDate(GetUiFormatedDateAsset(e));
            if (setValue) {
              setValue('bookingStartDate', GetUiFormatedDateAsset(e));
            }
          }
        }}
        minDate={getNewDate(PlatformFilterMinDate)}
        maxDate={
          bookingEndDate
            ? getNewDate(bookingEndDate as string)
            : getNewDate(oneYearFromToday as string)
        }
        popperPlacement="top-start"
      />
      <DatePicker
        label="Booking End Date"
        className="custom-style booking-date-filter endDate"
        name={'bookingEndDate'}
        labelClassName="date-range-label-bookings mt-3 mb-2"
        required={false}
        allowExternalOnChange={true}
        placeholderText="DD-MM-YYYY"
        selected={bookingEndDate ? getNewDate(bookingEndDate) : null}
        onChange={(e: any) => {
          if (isValidDate(GetUiFormatedDateAsset(e)) || !e) {
            setBookingEndDate(GetUiFormatedDateAsset(e));
            if (setValue) {
              setValue('bookingEndDate', GetUiFormatedDateAsset(e));
            }
          }
        }}
        minDate={
          bookingStartDate
            ? getNewDate(bookingStartDate as string)
            : getNewDate(PlatformFilterMinDate)
        }
        maxDate={getNewDate(oneYearFromToday as string)}
        popperPlacement="top-start"
      />
    </div>
  );
}

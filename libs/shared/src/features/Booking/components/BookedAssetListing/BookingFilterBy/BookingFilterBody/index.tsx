import {
  AssetTypeOptions,
  BookingPossibleFilters,
  BookingStatusOptions,
} from '@/features/Booking/types';
import Select, { OptionsProps } from '@/elements/Select';
import { useCallback, useMemo } from 'react';

import BookingCustomFilter from '../BookingCustomFilter';
import { FieldErrors } from 'react-hook-form';
import Input from '@/elements/Input';
import { ROLES } from '@/features/authentication/types';

interface IBookingFilterBodyProps {
  filterValue: BookingPossibleFilters;
  register: any;
  dateRangeOptions?: OptionsProps[];
  rangeSelected: string;
  setRangeSelected: (val: string) => void;
  scheduleDateRangeOptions?: OptionsProps[];
  scheduleRangeSelected: string;
  setScheduleRangeSelected: (val: string) => void;
  errors: FieldErrors<BookingPossibleFilters>;
  role?: ROLES;
  setValue?: any;
}

export default function BookingFilterBody({
  filterValue,
  register,
  scheduleDateRangeOptions,
  scheduleRangeSelected,
  setScheduleRangeSelected,
  dateRangeOptions,
  rangeSelected,
  setRangeSelected,
  errors,
  setValue,
  role,
}: IBookingFilterBodyProps) {
  const dateRangeUpdatedOptions = useMemo(() => {
    if (dateRangeOptions)
      return [{ label: 'Select Date', value: '' }, ...dateRangeOptions];
    return [{ label: 'Select Date', value: '' }];
  }, [dateRangeOptions]);
  const scheduleDateRangeUpdatedOptions = useMemo(() => {
    if (scheduleDateRangeOptions)
      return [{ label: 'Select Date', value: '' }, ...scheduleDateRangeOptions];
    return [{ label: 'Select Date', value: '' }];
  }, [scheduleDateRangeOptions]);

  const onDateOptionChange = useCallback(async (e: string) => {
    setRangeSelected(e as string);
  }, []);
  const onScheduleDateOptionChange = useCallback(async (e: string) => {
    setScheduleRangeSelected(e as string);
  }, []);
  return (
    <>
      <Input
        name="search"
        label="Search"
        type={'text'}
        defaultValue={filterValue.search}
        register={register}
        placeholder="Activity Name or Booking #"
        required={false}
        errors={errors}
      />

      {role !== ROLES.user && (
        <Input
          name="fullName"
          label="User Name"
          type={'text'}
          defaultValue={filterValue.fullName}
          register={register}
          placeholder="First Name, Last Name or Full Name"
          required={false}
          errors={errors}
        />
      )}

      {role !== ROLES.user && (
        <Select
          name="assetType"
          label="Asset Type"
          options={AssetTypeOptions}
          register={register}
          disabledOption=""
          defaultValue={filterValue.assetType ?? ''}
          required={false}
          errors={errors}
        />
      )}

      <Select
        name="status"
        label="Booking Status"
        options={BookingStatusOptions}
        register={register}
        defaultValue={filterValue.status ?? ''}
        disabledOption=""
        required={false}
        errors={errors}
      />
      {role === ROLES.user && (
        <Select
          name="bookingDateRange"
          label="Booking Date"
          register={register}
          options={dateRangeUpdatedOptions}
          defaultValue={filterValue.bookingDateRange ?? ''}
          disabledOption=""
          onChange={onDateOptionChange}
          required={false}
          errors={errors}
        />
      )}
      {rangeSelected === 'CUSTOM' && (
        <BookingCustomFilter
          filterValue={filterValue}
          register={register}
          errors={errors}
          setValue={setValue}
        />
      )}
      {role === ROLES.user && (
        <Select
          name="scheduleDateRange"
          label="Schedule Date"
          register={register}
          options={scheduleDateRangeUpdatedOptions}
          defaultValue={filterValue.scheduleDateRange ?? ''}
          disabledOption=""
          onChange={onScheduleDateOptionChange}
          required={false}
          errors={errors}
        />
      )}

      {scheduleRangeSelected === 'CUSTOM' && (
        <BookingCustomFilter
          filterValue={filterValue}
          register={register}
          errors={errors}
          isScheduleFilter={true}
          setValue={setValue}
        />
      )}
    </>
  );
}

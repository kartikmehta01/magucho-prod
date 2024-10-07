'use client';

import { useEffect, useState } from 'react';

import BookingFilterBody from './BookingFilterBody';
import BookingFilterByHeader from './BookingFilterByHeader';
import BookingFilterFooter from './BookingFilterFooter';
import { BookingFiltersValidation } from '@/features/Booking/constant/booking.validation';
import { BookingPossibleFilters } from '@/features/Booking/types';
import { Button } from '@/React-Bootstrap';
import { FILTER_VENDOR_MOBILE } from '@/assets/images';
import ImageWithPlaceholder from '@/elements/ImageWithPlaceholder';
import { OptionsProps } from '@/elements/Select';
import { ROLES } from '@/features/authentication/types';
import { findFiltersCount } from '@/features/VendorCreation/constants/functional';
import moment from 'moment';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { getNewDate, GetUiFormatedDateAsset } from 'lib/helper/functional';

type MobileFilterPropsType = {
  filterValue: BookingPossibleFilters;
  scheduleDateRangeOptions?: OptionsProps[];
  dateRangeOptions?: OptionsProps[];
  role?: ROLES;
  isFromBooking?: boolean;
  setFilterValue: (val: BookingPossibleFilters) => void;
};

export default function BookingFilterBy({
  filterValue,
  scheduleDateRangeOptions,
  dateRangeOptions,
  setFilterValue,
  isFromBooking = false,
  role = ROLES.vendor,
}: MobileFilterPropsType) {
  const [showFiltersInMobile, setShowFiltersInMobile] =
    useState<boolean>(false);
  const [rangeSelected, setRangeSelected] = useState<string>('');
  const [scheduleRangeSelected, setScheduleRangeSelected] =
    useState<string>('');
  const {
    register,
    setValue,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(BookingFiltersValidation),
    shouldFocusError: true,
  });

  const [closeBtn, setCloseBtn] = useState(false);

  const onSubmitHandler = handleSubmit((bodyData) => {
    if (
      bodyData.bookingDateRange === 'CUSTOM' &&
      !bodyData.bookingStartDate &&
      !bodyData.bookingEndDate
    ) {
      setRangeSelected('');
      delete bodyData.bookingDateRange;
    }
    if (
      bodyData.scheduleDateRange === 'CUSTOM' &&
      !bodyData.scheduleStartDate &&
      !bodyData.scheduleEndDate
    ) {
      setScheduleRangeSelected('');
      delete bodyData.scheduleDateRange;
    }
    if (bodyData.bookingDateRange !== 'CUSTOM') {
      delete bodyData.bookingStartDate;
      delete bodyData.bookingEndDate;
    }
    if (bodyData.scheduleDateRange !== 'CUSTOM') {
      delete bodyData.scheduleStartDate;
      delete bodyData.scheduleEndDate;
    }
    setFilterValue(bodyData as BookingPossibleFilters);
    setCloseBtn(!closeBtn);
    setShowFiltersInMobile(false);
  });

  useEffect(() => {
    if (filterValue) {
      setValue('assetType', filterValue.assetType);
      setValue('bookingDateRange', filterValue.bookingDateRange);
      filterValue.bookingDateRange &&
        setRangeSelected(filterValue.bookingDateRange);
      filterValue.bookingEndDate &&
        setValue(
          'bookingEndDate',
          GetUiFormatedDateAsset(filterValue.bookingEndDate),
        );
      filterValue.bookingStartDate &&
        setValue(
          'bookingStartDate',
          GetUiFormatedDateAsset(filterValue.bookingStartDate),
        );
      setValue('scheduleDateRange', filterValue.scheduleDateRange);
      filterValue.scheduleDateRange &&
        setScheduleRangeSelected(filterValue.scheduleDateRange);
      filterValue.scheduleEndDate &&
        setValue(
          'scheduleEndDate',
          GetUiFormatedDateAsset(filterValue.scheduleEndDate),
        );
      filterValue.scheduleStartDate &&
        setValue(
          'scheduleStartDate',
          GetUiFormatedDateAsset(filterValue.scheduleStartDate),
        );
      setValue('status', filterValue.status);
      setValue('search', filterValue.search?.trim());
      setValue('fullName', filterValue.fullName?.trim());
    }
  }, [filterValue]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [closeBtn]);

  const onClose = () => {
    reset();
    setCloseBtn(!closeBtn);
    setShowFiltersInMobile(false);
  };

  const onClear = () => {
    reset({});
    setRangeSelected('');
    setScheduleRangeSelected('');
    setFilterValue(
      role === ROLES.user ? { assetType: filterValue.assetType } : {},
    );
    setShowFiltersInMobile(false);
  };

  const commonFilterContent = (
    <>
      <BookingFilterBody
        filterValue={filterValue}
        register={register}
        errors={errors}
        dateRangeOptions={dateRangeOptions}
        rangeSelected={rangeSelected}
        setRangeSelected={setRangeSelected}
        scheduleDateRangeOptions={scheduleDateRangeOptions}
        scheduleRangeSelected={scheduleRangeSelected}
        setScheduleRangeSelected={setScheduleRangeSelected}
        role={role}
        setValue={setValue}
      />
      <BookingFilterFooter
        onApply={() => {
          onSubmitHandler();
        }}
        onClear={onClear}
      />
    </>
  );

  if (role === ROLES.user && !isFromBooking) {
    return commonFilterContent;
  }
  return (
    <>
      <Button
        variant="link"
        onClick={() => {
          setShowFiltersInMobile(true);
        }}
      >
        <ImageWithPlaceholder
          src={FILTER_VENDOR_MOBILE}
          alt="Filter"
          width={18}
          height={18}
        />
        Filter{' '}
        {role === ROLES.user && findFiltersCount(filterValue, 'assetType')
          ? `(${findFiltersCount(filterValue, 'assetType')})`
          : role !== ROLES.user && findFiltersCount(filterValue)
            ? `(${findFiltersCount(filterValue)})`
            : ''}
      </Button>
      <div className="filter-box full-width">
        <div className="mobile-filter">
          <div
            className={`mobile-filter-container ${
              !showFiltersInMobile && 'd-none'
            }`}
          >
            <BookingFilterByHeader onClose={onClose} />
            <div className="filter-container booking-filter">
              {commonFilterContent}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

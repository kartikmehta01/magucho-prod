import 'rc-slider/assets/index.css';

import * as Yup from 'yup';

import { Button, Col, Collapse, Form } from '@/React-Bootstrap';
import {
  GetUiFormatedDateAsset,
  getCurrentDate,
  getNewDate,
} from 'lib/helper/functional';
import { useCallback, useEffect, useRef, useState } from 'react';

import CustomImage from 'elements/ImageWithPlaceholder';
import { DROPARROW } from '@/assets/images';
import DatePicker from '@/elements/DatePicker';
import moment from 'moment';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

interface IDateRangeFilterProps {
  updateStartDate: (value: string) => void;
  updateEndDate: (value: string) => void;
  clearClicked: boolean;
  clearFilter: () => void;
  itemLabel: string;
  startDate?: string;
  endDate?: string;
}

export default function DateRangeFilter({
  updateEndDate,
  startDate,
  endDate,
  updateStartDate,
  clearClicked,
  clearFilter,
  itemLabel,
}: IDateRangeFilterProps) {
  const [open, setOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const FILTER_VALIDATION = Yup.object({
    startDate: Yup.string().optional(),
    endDate: Yup.string().optional(),
  });
  const { setValue } = useForm({
    resolver: yupResolver(FILTER_VALIDATION),
    shouldFocusError: true,
  });

  const isDateBefore = (date1: string, date2: string): boolean => {
    return moment(date1).isBefore(moment(date2));
  };
  useEffect(() => {
    setValue('startDate', startDate ? startDate : undefined);
    setValue('endDate', endDate ? endDate : undefined);
  }, [startDate, endDate]);
  useEffect(() => {
    if (clearClicked) {
      clearMe();
    }
  }, [clearClicked]);
  const handleStartDateChange = useCallback(
    (e: string) => {
      if (inputRef) {
        inputRef?.current?.click();
      }
      e = GetUiFormatedDateAsset(e);
      if (e && endDate && isDateBefore(endDate, e)) {
        updateEndDate('');
        setValue('startDate', e);
        updateStartDate(e);
        return;
      }
      setValue('startDate', e);
      updateStartDate(e);
    },
    [endDate, setValue],
  );

  const handleEndDateChange = useCallback(
    (e: string) => {
      if (inputRef) {
        inputRef?.current?.click();
      }
      e = GetUiFormatedDateAsset(e);
      if (e && startDate && isDateBefore(e, startDate as string)) {
        updateStartDate('');
        setValue('endDate', e);
        updateEndDate(e);
        return;
      }
      setValue('endDate', e);
      updateEndDate(e);
    },
    [startDate, setValue],
  );
  const clearMe = useCallback(() => {
    clearFilter();
  }, []);
  return (
    <div className="filter-box full-width">
      <div className="header-with-btn" onClick={() => setOpen(!open)}>
        <Button variant="link" aria-controls="filter-text" aria-expanded={open}>
          <CustomImage
            noPlaceholder={true}
            src={DROPARROW}
            alt="Drop arrow"
            width={12}
            height={12}
          />
          {itemLabel} {(startDate || endDate) && '(1)'}
        </Button>
        {(startDate || endDate) && (
          <Button variant="link" className="clr-btn" onClick={clearMe}>
            Clear
          </Button>
        )}
      </div>
      <Collapse in={open}>
        <div className="input-with-seprator">
          <Form className="min-max-form price-range-slider">
            <Form.Group className="form-group">
              <div className="min-max-text-container">
                <Col md={5} ref={inputRef}>
                  <p className="mt-0">From</p>
                  <DatePicker
                    name={'startDate'}
                    className="custom-style"
                    placeholderText="DD-MM-YYYY"
                    required={false}
                    selected={startDate ? getNewDate(startDate) : undefined}
                    onChange={(e: any) => {
                      handleStartDateChange(e);
                    }}
                    minDate={getNewDate(getCurrentDate())}
                    maxDate={endDate ? getNewDate(endDate) : undefined}
                    popperPlacement='top-end'
                  />
                </Col>
                <div className="seprator" />
                <Col md={5} ref={inputRef}>
                  <p className="mt-0">Till</p>
                  <DatePicker
                    className="custom-style"
                    name={'startDate'}
                    required={false}
                    placeholderText="DD-MM-YYYY"
                    selected={endDate ? getNewDate(endDate) : undefined}
                    onChange={(e: any) => {
                      handleEndDateChange(e);
                    }}
                    minDate={
                      startDate
                        ? getNewDate(startDate)
                        : getNewDate(getCurrentDate())
                    }
                    popperPlacement='top-start'
                  />
                </Col>
              </div>
            </Form.Group>
          </Form>
        </div>
      </Collapse>
    </div>
  );
}

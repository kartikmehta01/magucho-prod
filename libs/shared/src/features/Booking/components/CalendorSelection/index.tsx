'use client';

import '@/assets/style/calendor';

import {
  MaximumCalendorViewDate,
  MinimumCalendorViewDate,
} from '@/features/AssetDetails/constant/static';
import {
  SlotDayStatus,
  SlotScheduleDays,
  SlotScheduleResp,
} from '@/features/AssetDetails/types';
import { useCallback, useEffect, useRef, useState } from 'react';

import Calendar from 'react-calendar';
import Input from '@/elements/Input';
import { generateLabel } from '../../constant/static';
import { getMinimumStartDateToShowOnCalender } from 'lib/helper/functional';
import moment from 'moment';
import { useAppSelector } from '@/hooks';

type Value = [string | Date, string | Date];

export default function CalendorSelection({
  slotSchedule,
  onOptionChange,
  disabled,
}: {
  slotSchedule: SlotScheduleResp;
  onOptionChange: (id: string) => void;
  disabled?: boolean;
}) {
  const modalRef = useRef<HTMLDivElement>(null);

  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  const { slotScheduling } = useAppSelector((state) => state.bookingSlice);
  const [activeStartDate, setActiveStartDate] = useState<Date | string>(
    new Date(),
  );
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [scheduleRange, setScheduleRange] = useState<Value | undefined>([
    new Date() as Date,
    new Date() as Date,
  ]);
  const setTileDisabled = (date: Date | string): boolean => {
    const currentDate = moment();
    const providedDate = moment(date);
    const startDate = moment(slotSchedule.startDate);
    const endDate = moment(slotSchedule.endDate);

    if (endDate.isBefore(currentDate)) {
      // If endDate is before current date, return true
      return true;
    } else if (
      providedDate.isAfter(endDate) ||
      providedDate.isBefore(currentDate, 'day') ||
      providedDate.isBefore(startDate, 'day')
    ) {
      // If providedDate is after endDate or before current date, return true
      return true;
    } else {
      // If providedDate is between startDate and endDate and not before current date, return false
      return false;
    }
  };
  const setClassToCell = useCallback(
    (date: Date, dateArray: SlotScheduleDays[]) => {
      if (!dateArray || dateArray.length <= 0) {
        return '';
      }
      let classname;
      const CustomEnd = moment(slotSchedule.endDate);
      const currentDate = moment();
      if (CustomEnd.isBefore(currentDate)) {
        return '';
      }
      dateArray.find((x) => {
        if (
          date.getDay() === new Date(x.startDate).getDay() &&
          date.getMonth() === new Date(x.startDate).getMonth() &&
          date.getDate() === new Date(x.startDate).getDate()
        ) {
          if (x.status === SlotDayStatus.NOT_AVAILABLE) {
            classname = 'highlight-calender-day-not-avail';
            return true;
          }
          classname = 'highlight-calender-day';
          return true;
        }
      });
      if (
        slotScheduling &&
        date.getDay() === new Date(slotScheduling.startDate).getDay() &&
        date.getMonth() === new Date(slotScheduling.startDate).getMonth() &&
        date.getDate() === new Date(slotScheduling.startDate).getDate()
      ) {
        classname = 'highlight-selected-calender-day';
        return classname;
      }
      return classname;
    },
    [slotScheduling, slotSchedule.schedule],
  );

  const checkDateExist = useCallback(
    (date: Date, dateArray: SlotScheduleDays[]) => {
      if (!dateArray || dateArray.length <= 0) {
        return '';
      }
      let id;
      dateArray.find((x) => {
        if (
          date.getDay() === new Date(x.startDate).getDay() &&
          date.getMonth() === new Date(x.startDate).getMonth() &&
          date.getDate() === new Date(x.startDate).getDate() &&
          x.status === SlotDayStatus.AVAILABLE
        ) {
          id = x.id;
        }
      });

      if (slotScheduling?.id !== id) {
        id && onOptionChange(id);
      }

      id && setIsModalOpen(false);
    },
    [slotSchedule.schedule, onOptionChange, slotScheduling],
  );

  useEffect(() => {
    const handleClickOutside = (event: any) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        setIsModalOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (slotScheduling?.startDate) {
      setSelectedDate(generateLabel(slotScheduling?.startDate));
    }
  }, [slotScheduling]);

  useEffect(() => {
    if (slotSchedule.startDate) {
      setActiveStartDate(
        getMinimumStartDateToShowOnCalender(slotSchedule.startDate),
      );
    }
    if (slotSchedule.startDate && slotSchedule.endDate) {
      const CustomEnd = moment(slotSchedule.endDate);
      const currentDate = moment();
      if (CustomEnd.isBefore(currentDate)) {
        setScheduleRange(undefined);
      } else {
        setScheduleRange([slotSchedule.startDate, slotSchedule.endDate]);
      }
    }
  }, [slotSchedule.startDate, slotSchedule.endDate]);

  return (
    <div ref={modalRef}>
      <Input
        label={''}
        name={`Schedule`}
        type="text"
        readOnly={true}
        placeholder={'Select Schedule'}
        value={selectedDate}
        required={false}
        disabled={disabled}
        onClick={() => {
          if (!disabled) {
            setIsModalOpen(!isModalOpen);
          }
        }}
      />
      {isModalOpen && (
        <div
          // ref={modalRef}
          className="price-option-modal-container calendar-modal"
        >
          <Calendar
            // selectRange={true}
            maxDetail="month"
            onClickDay={(e) => {
              checkDateExist(e, slotSchedule.schedule);
            }}
            tileClassName={({ date }) => {
              return setClassToCell(date, slotSchedule.schedule);
            }}
            value={scheduleRange}
            calendarType="iso8601"
            minDate={MinimumCalendorViewDate()}
            maxDate={MaximumCalendorViewDate()}
            // showNeighboringMonth={false}
            tileDisabled={({ date }) => setTileDisabled(date)}
            goToRangeStartOnSelect={false}
            activeStartDate={new Date(activeStartDate)}
            onActiveStartDateChange={(data) => {
              if (data.action !== 'onChange') {
                setActiveStartDate(data.activeStartDate as Date);
              }
            }}
          />
        </div>
      )}
    </div>
  );
}

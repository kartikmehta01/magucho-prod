'use client';

import '@/assets/style/calendor';
import {
  DayStatus,
  ScheduleDays,
  SchedulePathUrl,
} from '@/features/AssetDetails/types';
import {
  areDatesEqual,
  isDateInRange,
  isEndDateBeforeStartDate,
  setClassToCell,
} from '@/features/AssetDetails/constant/static';
import {
  removeBookingData,
  setCurrentBooking,
  setScheduling,
  setShowCalender,
} from '@/segments/booking.slice';
import { useAppDispatch, useAppSelector } from '@/hooks';
import { useEffect, useRef, useState } from 'react';

import { AssestTypes } from '@/types';
import Calendar from 'react-calendar';
import moment from 'moment';
import { useGetAssetScheduleMutation } from '@/service/assetScheduleApi';
import { GetApiFormatedDate, GetUiFormatedDate } from 'lib/helper/functional';

type ValuePiece = Date | null;

type Value = [ValuePiece, ValuePiece];

type CalendorSchedulingProp = {
  typeOfAsset: AssestTypes;
  id: string;
};

export default function CalendorScheduling({
  typeOfAsset,
  id,
}: CalendorSchedulingProp) {
  const [availableFromDate, setAvailableFromDate] = useState<string | Date>();
  const [availableUptoDate, setAvailableUptoDate] = useState<string | Date>();
  const [selectedStartDate, setSelectedStartDate] = useState<string | Date>();
  const [selectedEndDate, setSelectedEndDate] = useState<string | Date>();
  const { showCalender } = useAppSelector((state) => state.bookingSlice);
  const dispatch = useAppDispatch();
  const [dbClick, setDbClick] = useState<Date | string>();
  const [getAssetSchedule, responseOfSchedule] = useGetAssetScheduleMutation();
  const [dateArray, setDateArray] = useState<ScheduleDays[]>([]);
  const [scheduleRange, setScheduleRange] = useState<Value>([
    new Date() as Date,
    new Date() as Date,
  ]);
  const [activeStartDate, setActiveStartDate] = useState(new Date());
  const targetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (showCalender) {
      if (targetRef.current) {
        targetRef.current.scrollIntoView({
          behavior: 'smooth',
        });
      }
      dispatch(setShowCalender(false));
    }
  }, [showCalender]);

  const handleIntersection: IntersectionObserverCallback = (
    entries,
    observer,
  ) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        // Element is in view, trigger function here
        let urlTemplate = SchedulePathUrl[typeOfAsset];
        urlTemplate = urlTemplate.replace('{id}', id);
        getAssetSchedule({ url: urlTemplate });
        observer.disconnect();
      }
    });
  };

  useEffect(() => {
    const options: IntersectionObserverInit = {
      root: null, // Use the viewport as the root
      rootMargin: '0px', // No margin
      threshold: 0.5, // Trigger when 50% of the element is visible
    };

    const observer = new IntersectionObserver(handleIntersection, options);

    if (targetRef.current) {
      observer.observe(targetRef.current);
    }

    // Cleanup: disconnect the observer when the component unmounts
    return () => observer.disconnect();
  }, []);

  const checkDateExist = (
    date: Date,
    dateArray: ScheduleDays[],
    isStartDate: boolean,
  ) => {
    if (dbClick && areDatesEqual(date, dbClick as Date)) {
      setDbClick('');
      setSelectedStartDate(GetUiFormatedDate(date));
      setSelectedEndDate(GetUiFormatedDate(date));
      return;
    }
    setDbClick(date);
    if (
      !isStartDate &&
      selectedStartDate &&
      isEndDateBeforeStartDate(selectedStartDate, date)
    ) {
      isStartDate = true;
    }

    const data = dateArray.find((x) => {
      if (areDatesEqual(x.date, date)) {
        if (x.status === DayStatus.NOT_AVAILABLE) {
          return true;
        }
      }
    });
    if (
      !data &&
      availableFromDate &&
      availableUptoDate &&
      isDateInRange(date, availableFromDate, availableUptoDate)
    ) {
      if (isStartDate) {
        setSelectedStartDate(GetUiFormatedDate(date));
      } else if (!isStartDate) {
        setSelectedEndDate(GetUiFormatedDate(date));
        // setDates();
      }
    }
  };

  const setDates = () => {
    if (selectedStartDate && selectedEndDate && dateArray) {
      const notRightRange = dateArray.find((x) => {
        if (
          x.status === DayStatus.NOT_AVAILABLE &&
          isDateInRange(x.date, selectedStartDate, selectedEndDate)
        ) {
          setSelectedStartDate(selectedEndDate);
          setScheduleRange([selectedEndDate as Date, selectedEndDate as Date]);
          dispatch(
            setCurrentBooking({
              startDate: GetApiFormatedDate(selectedStartDate),
              endDate: GetApiFormatedDate(selectedEndDate),
            }),
          );
          return true;
        }
      });

      if (!notRightRange) {
        setScheduleRange([selectedStartDate as Date, selectedEndDate as Date]);
        dispatch(
          setCurrentBooking({
            startDate: GetApiFormatedDate(selectedStartDate),
            endDate: GetApiFormatedDate(selectedEndDate),
          }),
        );
        dispatch(
          setScheduling(
            filterScheduleDaysByDateRange(
              selectedStartDate,
              selectedEndDate,
              dateArray,
            ),
          ),
        );
      }
    }
  };

  useEffect(() => {
    setDates();
  }, [selectedStartDate, selectedEndDate]);

  useEffect(() => {
    if (responseOfSchedule.isSuccess) {
      if (responseOfSchedule.data && responseOfSchedule.data.data) {
        setAvailableFromDate(
          GetUiFormatedDate(responseOfSchedule.data.data.startDate),
        );
        setAvailableUptoDate(
          GetUiFormatedDate(responseOfSchedule.data.data.endDate),
        );
        setDateArray(responseOfSchedule.data.data.days);
        setActiveStartDate(new Date(responseOfSchedule.data.data.startDate));
        // dispatch(removeBookingData());
      }
    }
  }, [responseOfSchedule]);

  function filterScheduleDaysByDateRange(
    startDate: Date | string,
    endDate: Date | string,
    scheduleDays: ScheduleDays[],
  ): ScheduleDays[] {
    const momentStartDate = moment(startDate);
    const momentEndDate = moment(endDate);

    return scheduleDays.filter((day) => {
      const momentDay = moment(day.date);
      return (
        momentDay.isSameOrAfter(momentStartDate) &&
        momentDay.isSameOrBefore(momentEndDate)
      );
    });
  }

  const setTileDisabled = (date: Date | string): boolean => {
    if (
      availableFromDate &&
      availableUptoDate &&
      !isDateInRange(date, availableFromDate, availableUptoDate)
    ) {
      return true;
    }
    return false;
  };

  const handleClickOnDate = (e: Date) => {
    if (selectedStartDate) {
      checkDateExist(e, dateArray, false);
    } else {
      checkDateExist(e, dateArray, true);
    }
  };

  const clearBookingData = () => {
    dispatch(removeBookingData());
    setScheduleRange([new Date() as Date, new Date() as Date]);
  };

  return (
    <div ref={targetRef} className="content-box ">
      <h5 className="box-title">Select Delivery & Pickup Date </h5>
      <p>Add your dates to get exact pricing</p>
      <div className="custom-calendar">
        <Calendar
          onClickDay={(e) => handleClickOnDate(e)}
          tileClassName={(e) => setClassToCell(e.date, dateArray)}
          calendarType="iso8601"
          value={scheduleRange}
          showDoubleView={true}
          showNeighboringMonth={false}
          goToRangeStartOnSelect={false}
          tileDisabled={({ date }) => setTileDisabled(date)}
          activeStartDate={activeStartDate}
          onActiveStartDateChange={(data) => {
            if (data.action !== 'onChange') {
              setActiveStartDate(data.activeStartDate as Date);
            }
          }}
        />
      </div>
      <div className="legend-with-button">
        <div className="calender-legends">
          {/* <div className="legend-box experiences">
            <div className="legend-name">Experiences</div>
          </div> */}
          <div className="legend-box waitlisted">
            <div className="legend-name">Custom</div>
          </div>
          <div className="legend-box notavailable">
            <div className="legend-name">Not Available</div>
          </div>
        </div>
        <button
          className="btn btn-link btn-link-info"
          onClick={clearBookingData}
        >
          Clear Dates
        </button>
      </div>
    </div>
  );
}

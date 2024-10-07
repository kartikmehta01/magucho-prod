import { Col } from '@/React-Bootstrap';
import {
  DateInputTypeEnum,
  isDateInRange,
} from '@/features/AssetDetails/constant/static';
import {
  SlotDayStatus,
  SlotScheduleDays,
  SlotScheduleResp,
} from '@/features/AssetDetails/types';
import { Dispatch, SetStateAction, useEffect, useState } from 'react';
import Calendar from 'react-calendar';
// import '@/assets/style/calendor';

type ValuePiece = Date | null;

type Value = [ValuePiece, ValuePiece];

export default function ScheduleCalender({
  scheduleData,
  setRefetch,
  setShowTable,
  setClickedDateId,
  setScrollTo,
}: {
  scheduleData: SlotScheduleResp;
  setRefetch: Dispatch<SetStateAction<boolean>>;
  setShowTable: Dispatch<SetStateAction<boolean>>;
  setClickedDateId: Dispatch<SetStateAction<string>>;
  setScrollTo: Dispatch<SetStateAction<boolean>>;
}) {
  const [activeStartDate, setActiveStartDate] = useState<Date | string>(
    new Date(),
  );
  const [scheduleRange, setScheduleRange] = useState<Value | undefined>();
  const [clickedDate, setClickedDate] = useState<Date | string>('');
  const [dateInputType, setDateInputType] = useState<DateInputTypeEnum>(
    DateInputTypeEnum.ONE_INPUT,
  );

  const setClassToCell = (date: Date, dateArray: SlotScheduleDays[]) => {
    if (!dateArray) {
      return '';
    }
    if (dateArray && dateArray.length <= 0) {
      return '';
    }
    let classname;
    if (dateInputType === DateInputTypeEnum.MULTIDAY_RANGE_INPUT) {
      dateArray.find((x) => {
        if (x.endDate && isDateInRange(date, x.startDate, x.endDate)) {
          if (x.status === SlotDayStatus.NOT_AVAILABLE) {
            //not available
            classname = 'disable-range';
            return true;
          }
          classname = 'highlight-calender-schedule-day';
          return true;
        }
      });

      return classname;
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
        classname = 'highlight-calender-schedule-day';
        return true;
      }
    });
    return classname;
  };

  const checkDateExist = (date: Date, dateArray: SlotScheduleDays[]) => {
    // if (dateArray.length <= 0) {
    //   return;
    // }
    if (dateInputType === DateInputTypeEnum.MULTIDAY_RANGE_INPUT) {
      dateArray.find((x) => {
        if (x.endDate && isDateInRange(date, x.startDate, x.endDate)) {
          setClickedDate(date);
          setClickedDateId(x.id);
          setShowTable(true);
          setScrollTo(true);
          return true;
        }
      });
      return;
    }

    const exist = dateArray.find((x) => {
      if (
        date.getDay() === new Date(x.startDate).getDay() &&
        date.getMonth() === new Date(x.startDate).getMonth() &&
        date.getDate() === new Date(x.startDate).getDate()
      ) {
        setClickedDate(date);
        setClickedDateId(x.id);
        return true;
      }
    });
    if (
      !exist &&
      isDateInRange(date, scheduleData.startDate, scheduleData.endDate)
    ) {
      setClickedDateId('');
      setClickedDate(date);
      setShowTable(true);
      setScrollTo(true);
    } else if (exist) {
      setScrollTo(true);
      setShowTable(true);
    }
  };

  useEffect(() => {
    if (scheduleData.schedule && scheduleData.schedule.length) {
      setActiveStartDate(scheduleData.schedule[0].startDate);
    }
  }, [scheduleData]);

  useEffect(() => {
    setScheduleRange(undefined);
    if (!scheduleData.isMultiday && scheduleData.isRecurring) {
      setDateInputType(DateInputTypeEnum.SINGLE_DAY_RANGE_INPUT);
      setScheduleRange([scheduleData.startDate, scheduleData.endDate]);
    } else if (scheduleData.isMultiday && !scheduleData.isRecurring) {
      setDateInputType(DateInputTypeEnum.MULTIDAY_RANGE_INPUT);
      setScheduleRange([scheduleData.startDate, scheduleData.endDate]);
    }
  }, [scheduleData]);

  return (
    <>
      <Col>
        {dateInputType && (
          <Calendar
            // selectRange={true}
            onClickDay={(e) => {
              checkDateExist(e, scheduleData.schedule);
            }}
            tileClassName={({ date }) => {
              return setClassToCell(date, scheduleData.schedule);
            }}
            calendarType="iso8601"
            value={scheduleRange}
            showDoubleView={true}
            // showNeighboringMonth={false}
            goToRangeStartOnSelect={false}
            activeStartDate={new Date(activeStartDate)}
            onActiveStartDateChange={(data) => {
              if (data.action !== 'onChange') {
                setActiveStartDate(data.activeStartDate as Date);
              }
            }}
          />
        )}
      </Col>
    </>
  );
}

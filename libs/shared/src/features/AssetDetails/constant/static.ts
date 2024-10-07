import {
  DayPriceOption,
  DayStatus,
  ErrorMessageProps,
  ScheduleDays,
  ScheduledSlotResp,
  SlotScheduleDays,
} from '../types';

import { SCHEDULE_TYPE_VALIDATION_MESSAGE } from './message';
import { TIME_FORMAT } from '@/constants';
import { TimeSlectorType } from '@/components/TimeSelector';
import moment from 'moment';

export const setClassToCell = (date: Date, dateArray: ScheduleDays[]) => {
  if (dateArray.length <= 0) {
    return '';
  }
  let classname;
  dateArray.find((x) => {
    if (
      date.getDay() === new Date(x.date).getDay() &&
      date.getMonth() === new Date(x.date).getMonth() &&
      date.getDate() === new Date(x.date).getDate()
    ) {
      if (x.status === DayStatus.NOT_AVAILABLE) {
        classname = 'highlight-calender-day-not-avail';
        return true;
      }
      classname = 'highlight-calender-day';
      return true;
    }
  });
  return classname;
};

export function isDateInRange(
  clickDate: Date | string,
  startDate: Date | string,
  endDate: Date | string,
): boolean {
  const clickDateTime = new Date(clickDate);
  const startDateTime = new Date(startDate);
  const endDateTime = new Date(endDate);

  // Extract date parts to compare without time
  const clickDateOnly = new Date(
    clickDateTime.getFullYear(),
    clickDateTime.getMonth(),
    clickDateTime.getDate(),
  );
  const startDateOnly = new Date(
    startDateTime.getFullYear(),
    startDateTime.getMonth(),
    startDateTime.getDate(),
  );
  const endDateOnly = new Date(
    endDateTime.getFullYear(),
    endDateTime.getMonth(),
    endDateTime.getDate(),
  );

  // Check if clickDate is equal to or after startDate and equal to or before endDate
  return clickDateOnly >= startDateOnly && clickDateOnly <= endDateOnly;
}

export function checkIfDateValid(startDate: Date, endDate: Date): boolean {
  const differenceInMilliseconds = endDate.getTime() - startDate.getTime();
  const differenceInDays = differenceInMilliseconds / (1000 * 60 * 60 * 24);

  return differenceInDays < 90;
}

export function areDatesEqual(
  date1: Date | string,
  date2: Date | string,
): boolean {
  return moment(date1).isSame(moment(date2));
}

export function isEndDateBeforeStartDate(
  startDate: Date | string,
  endDate: Date | string,
): boolean {
  const momentStartDate = moment(startDate);
  const momentEndDate = moment(endDate);

  return momentEndDate.isBefore(momentStartDate);
}

export function isTimeEqual(
  time1?: Date | string,
  time2?: Date | string,
): boolean {
  if (!time1 && !time2) {
    return true;
  }
  if (!time1 || !time2) {
    // If any of the times is undefined or null, consider them not equal
    return false;
  }

  const momentTime1 =
    typeof time1 === 'string' ? moment(time1, 'HH:mm') : moment(time1);
  const momentTime2 =
    typeof time2 === 'string' ? moment(time2, 'HH:mm') : moment(time2);

  // Use moment.isSame() to compare times
  return momentTime1.isSame(momentTime2);
}

export const NULLABLE_TIME = 'HH:mm';

export const MinuteOptions = [
  { label: 'MM', value: '' },
  { label: '00', value: '00' },
  { label: '30', value: '30' },
];

export const AmPmOptions = [
  { label: 'AM/PM', value: '' },
  { label: 'AM', value: 'AM' },
  { label: 'PM', value: 'PM' },
];

export enum DateInputTypeEnum {
  ONE_INPUT = 'ONE_INPUT',
  SINGLE_DAY_RANGE_INPUT = 'SINGLE_DAY_RANGE_INPUT',
  MULTIDAY_RANGE_INPUT = 'MULTIDAY_RANGE_INPUT',
  MULTIPLE_RANGE_INPUT = 'MULTIPLE_RANGE_INPUT',
}

export const setEndDateAccordingly = (
  sd: Date | string,
  duration: number,
  inputType: DateInputTypeEnum,
  setValue?: any,
): Date | string | undefined => {
  if (
    inputType === DateInputTypeEnum.MULTIPLE_RANGE_INPUT ||
    inputType === DateInputTypeEnum.MULTIDAY_RANGE_INPUT
  ) {
    const startDate = moment(sd);
    let endDate: Date | string = startDate
      .clone()
      .add(duration - 1, 'days')
      .toDate();
    endDate = moment(endDate).format('YYYY-MM-DD');
    setValue && setValue('endDate', endDate);
    return endDate;
  }
};

export const isBodySameAsPrev = (
  bodyData: any,
  scheduleData?: SlotScheduleDays,
): any => {
  if (!scheduleData) {
    return bodyData;
  }
  const scheduleStartDate = moment(scheduleData.startDate);
  const bodyStartDate = moment(bodyData.startDate);
  const newData: any = {};
  if (!scheduleStartDate.isSame(bodyStartDate)) {
    newData['startDate'] = bodyData.startDate;
  }
  if (scheduleData.endDate && bodyData.endDate) {
    const scheduleEndDate = moment(scheduleData.endDate);
    const bodyEndDate = moment(bodyData.endDate);

    if (!scheduleEndDate.isSame(bodyEndDate)) {
      newData['endDate'] = bodyData.endDate;
    }
  } else if (bodyData.endDate) {
    newData['endDate'] = bodyData.endDate;
  }
  return newData;
};

export const validateFormData = (
  bodyData: any,
  inputType: DateInputTypeEnum,
  duration: number,
  id?: string,
): string | null => {
  if (
    inputType !== DateInputTypeEnum.ONE_INPUT &&
    bodyData.endDate &&
    isEndDateBeforeStartDate(bodyData.startDate, bodyData.endDate)
  ) {
    return SCHEDULE_TYPE_VALIDATION_MESSAGE.RANGE.INVALID;
  }
  if (isEndDateBeforeStartDate(new Date(), bodyData.startDate)) {
    return SCHEDULE_TYPE_VALIDATION_MESSAGE.START_DATE.MIN;
  }
  if (inputType && isEndDateBeforeStartDate(new Date(), bodyData.endDate)) {
    return SCHEDULE_TYPE_VALIDATION_MESSAGE.END_DATE.MIN;
  }

  if (
    (inputType === DateInputTypeEnum.MULTIPLE_RANGE_INPUT ||
      inputType === DateInputTypeEnum.MULTIDAY_RANGE_INPUT) &&
    bodyData.endDate &&
    !isDurationValid(
      { startDate: bodyData.startDate, endDate: bodyData.endDate },
      duration,
    )
  ) {
    return `${SCHEDULE_TYPE_VALIDATION_MESSAGE.RANGE.DURATION} ${duration}`;
  }

  return null;
};

export const isDurationValid = (
  bodyData: { startDate: string | Date; endDate: string | Date },
  duration: number,
): boolean => {
  const { startDate, endDate } = bodyData;

  if (startDate && endDate) {
    const startMoment = moment(startDate);
    const endMoment = moment(endDate);

    const diffInDays = endMoment.diff(startMoment, 'days') + 1;

    return diffInDays === duration;
  }

  return false;
};

export const filterOutOptions = (
  listOfElements: DayPriceOption[],
  options: DayPriceOption[],
) => {
  const elements: DayPriceOption[] = [];
  options.forEach((item) => {
    const existingElement = listOfElements.find((x) => {
      if (x.priceOptionId === item.priceOptionId) {
        if (x.price === item.price) {
          if (item.id) {
            elements.push({
              id: item.id,
              priceOptionId: item.priceOptionId,
              price: item.price,
              isActive: item.isActive,
            });
          }
          return false;
        }
        return true;
      }
      return false;
    });
    if (existingElement?.price) {
      const newElement: DayPriceOption = {
        priceOptionId: item.priceOptionId,
        price: item.price,
        isActive: item.isActive,
      };

      if (item.id) {
        newElement.id = item.id;
      }

      elements.push(newElement);
    }
  });

  return elements;
};

export const getErrorMessage = ({ index, errors }: ErrorMessageProps) => {
  const errorToShare = errors['priceOptions'];
  if (errorToShare && Array.isArray(errorToShare) && errorToShare[index]) {
    const message = errorToShare[index]?.price?.message;
    return message;
  } else {
    return errorToShare?.message;
  }
};

export const updateTime = (
  name: string,
  setValue: any,
  daySlot?: TimeSlectorType,
) => {
  if (!daySlot && (name === 'startTime' || name === 'endTime')) {
    setValue(name, NULLABLE_TIME);
    return;
  }
  if (!daySlot) {
    return;
  }
  const momentFormat = 'hh:mm A';
  const timeString = `${daySlot.hour}:${daySlot.min} ${daySlot.amPm}`;
  const momentTime = moment(timeString, momentFormat);

  if (
    daySlot &&
    daySlot.hour &&
    daySlot.min &&
    daySlot.amPm &&
    (name === 'startTime' || name === 'endTime')
  ) {
    setValue(name, momentTime.format(TIME_FORMAT));
  } else if (name === 'startTime' || name === 'endTime') {
    setValue(name, NULLABLE_TIME);
  }
};

export const compareFilteredData = (
  filtered: any,
  asset?: ScheduledSlotResp,
): boolean | undefined => {
  return (
    asset &&
    filtered.status === asset.status &&
    isTimeEqual(filtered.startTime, asset.startTime as string) &&
    isTimeEqual(filtered.endTime, asset.endTime as string) &&
    filtered.quantity === asset.quantity &&
    !filtered.priceOptions
  );
};

export const updatePriceOptions = (
  options: DayPriceOption[] | undefined,
  listOfElements: DayPriceOption[],
  setValue: any,
) => {
  options?.forEach((item) => {
    listOfElements.find((x, index) => {
      if (x.priceOptionId === item.priceOptionId) {
        const newEle = {
          id: item.id,
          priceOptionId: item.priceOptionId,
          price: item.price,
          name: x.name,
          isActive: x.isActive,
        };
        setValue(`priceOptions.${index}`, newEle);
      }
    });
  });
};

export const MinimumCalendorViewDate = () => {
  return new Date();
};

export const MaximumCalendorViewDate = () => {
  return moment().add(1, 'year').toDate();
};

export const AssetScheduleTypeoptions = [
  {
    label: 'Single Day',
    value: 'false',
  },
  {
    label: 'Mutiple Day',
    value: 'true',
  },
];

export const RecuringTypeOptions = [
  {
    label: 'Yes',
    value: 'true',
  },
  {
    label: 'No',
    value: 'false',
  },
];

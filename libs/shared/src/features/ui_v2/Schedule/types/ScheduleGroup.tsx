import {
  GetUiFormatedDate,
  getDateInNumberFormat,
  getDifferenceOfTwoDays,
  isSecondDateBeforeFirst,
} from 'lib/helper/functional';
import { ICustomDates, IDateRangeProps } from '.';
import { SlotDayStatus, SlotScheduleResp } from '@/features/AssetDetails/types';
import { memo, useCallback, useEffect, useMemo, useState } from 'react';

import { AssestTypes } from 'types/asset';
import DateRangePicker from '@/elements/ui_v2/DateRangePicker';
import { ISettingsProps } from '../SlotSchedule';
import ScheduleCalendarInput from '../ScheduleCalenderInput';

interface IScheduleGroupProps {
  slotScheduleData?: SlotScheduleResp;
  isSave: boolean;
  typeOfAsset: AssestTypes;
  id: string;
  settings: ISettingsProps;
  selectedDateId?: string;
  updateScheduleId?: string;
  onDateSelect(dateId: string, forceReset?: boolean): void;
  selectedDate: ICustomDates;
  setSelectedDate: (val: ICustomDates) => void;
  disabledAllActions: boolean;
  refetchAsset?: () => void;
}

const ScheduleGroup = ({
  slotScheduleData,
  isSave,
  typeOfAsset,
  id,
  settings,
  selectedDateId,
  updateScheduleId,
  onDateSelect,
  selectedDate,
  setSelectedDate,
  disabledAllActions,
  refetchAsset,
}: IScheduleGroupProps) => {
  const [startDateEdit, setStartDateEdit] = useState<boolean>(false);
  const [endDateEdit, setEndDateEdit] = useState<boolean>(false);
  const [isCreate, setIsCreate] = useState<boolean>(isSave);
  const [dateRange, setDateRange] = useState<IDateRangeProps | undefined>(
    undefined,
  );
  const [showSaveUpdateButton, setShowSaveUpdateButton] =
    useState<boolean>(false);
  const [existingDateRange, setExistingDateRange] = useState<
    IDateRangeProps | undefined
  >(undefined);
  const [sinDayRecInitStartDate, SetSinDayRecInitStartDate] = useState<
    ICustomDates | undefined
  >();

  const handleIntialSetOfData = useCallback(
    (reset: boolean) => {
      if (!slotScheduleData?.isMultiday && slotScheduleData?.isRecurring) {
        const scheduleData = slotScheduleData?.schedule || [];
        const filterSortedSchedule = [...scheduleData]
          .sort(
            (a, b) =>
              getDateInNumberFormat(a.startDate) -
              getDateInNumberFormat(b.startDate),
          )
          ?.filter((item) => !item.isHistorical);
        if (filterSortedSchedule.length) {
          if (!dateRange || reset) {
            SetSinDayRecInitStartDate(filterSortedSchedule[0].startDate);
            setDateRange({
              startDate: filterSortedSchedule[0].startDate,
              endDate:
                filterSortedSchedule[filterSortedSchedule.length - 1].startDate,
            });
            setExistingDateRange(undefined);
          }
          setIsCreate(false);
        } else {
          setIsCreate(true);
        }
      } else {
        if (selectedDateId && slotScheduleData?.schedule) {
          const scheduleData = slotScheduleData?.schedule?.find(
            (item) => item.id === selectedDateId,
          );
          if (scheduleData && scheduleData.endDate) {
            setExistingDateRange({
              startDate: scheduleData?.startDate,
              endDate: scheduleData?.endDate,
            });
          }
        }
      }
    },
    [slotScheduleData, selectedDateId],
  );

  const cancel = useCallback(
    (forceReset?: boolean) => {
      forceReset = forceReset === undefined ? false : forceReset;
      setStartDateEdit(false);
      setEndDateEdit(false);
      setExistingDateRange(undefined);
      setDateRange(undefined);
      setShowSaveUpdateButton(false);
      if (forceReset) {
        handleIntialSetOfData(true);
      } else if (startDateEdit || endDateEdit) {
        handleIntialSetOfData(false);
      }
    },
    [handleIntialSetOfData, startDateEdit, endDateEdit],
  );

  const dateIsWithinAnyRange = useCallback(
    (date: Date) => {
      if (!(settings.ranges && settings.ranges.length)) return false;
      const updatedDate = GetUiFormatedDate(date);
      return settings.ranges.some((range) => {
        return (
          range.startDate &&
          range.endDate &&
          updatedDate >= GetUiFormatedDate(range.startDate) &&
          updatedDate <= GetUiFormatedDate(range.endDate)
        );
      });
    },
    [settings.ranges],
  );

  const handleButtonView = useCallback(
    (value: boolean, isSingleDayRec: boolean) => {
      if (isSingleDayRec && (startDateEdit || endDateEdit)) {
        setShowSaveUpdateButton(true);
      } else if (isSingleDayRec) {
        setShowSaveUpdateButton(false);
      } else {
        setShowSaveUpdateButton(value);
      }
    },
    [startDateEdit, endDateEdit],
  );

  const chooseExistingDate = useCallback(
    (date: ICustomDates, updateRange?: boolean) => {
      updateRange = updateRange === undefined ? true : updateRange;
      const updatedDate = GetUiFormatedDate(date);
      if (
        slotScheduleData?.schedule &&
        slotScheduleData.schedule.length &&
        updatedDate
      ) {
        const item = slotScheduleData?.schedule.find((item) => {
          return (
            item.startDate &&
            item.endDate &&
            updatedDate === GetUiFormatedDate(item.startDate)
          );
        });
        if (item) {
          handleButtonView(
            false,
            !slotScheduleData.isMultiday && slotScheduleData.isRecurring,
          );
          onDateSelect(item.id);
          setSelectedDate(item.startDate);
          if (
            !(!slotScheduleData.isMultiday && slotScheduleData.isRecurring) &&
            updateRange
          ) {
            if (item.startDate && item.endDate) {
              setExistingDateRange({
                startDate: item.startDate,
                endDate: item.endDate,
              });
              setDateRange(undefined);
            }
          }
          return item.id;
        }
      }
      handleButtonView(
        true,
        !!(!slotScheduleData?.isMultiday && slotScheduleData?.isRecurring),
      );
      onDateSelect('');
      return '';
    },
    [slotScheduleData, handleButtonView],
  );

  const handleDateChange = useCallback(
    (date: ICustomDates | [ICustomDates, ICustomDates]) => {
      setSelectedDate(Array.isArray(date) ? date[0] : date);
      if (settings.signleDay && settings.recurring) {
        handleNormalRange(date as [ICustomDates, ICustomDates]);
      } else if (settings.signleDay) {
        handleSignleDayNonRec(date as ICustomDates);
      } else if (!settings.signleDay && settings.recurring) {
        handleAutoRangeChange(date as [ICustomDates, ICustomDates]);
      } else if (!settings.signleDay) {
        handleAutoRangeChange(date as [ICustomDates, ICustomDates]);
      }
    },
    [settings, startDateEdit, endDateEdit, isCreate],
  );

  const handleAutoRangeChange = useCallback(
    (startDate: [ICustomDates, ICustomDates]) => {
      if (!startDate[0]) return;
      if (chooseExistingDate(startDate[0])) {
        return;
      } else if (settings.recurring) {
        setIsCreate(true);
      } else {
        setIsCreate(isSave);
      }
      const adjustedEndDate = new Date(startDate[0]);
      adjustedEndDate.setDate(startDate[0].getDate() + settings.duration - 1);
      setDateRange({ startDate: startDate[0], endDate: adjustedEndDate });
    },
    [settings, chooseExistingDate, isSave],
  );

  const handleNormalRange = useCallback(
    (selectedDate: [ICustomDates, ICustomDates]) => {
      chooseExistingDate(selectedDate[0]);
      if (startDateEdit) {
        setDateRange((pre) => {
          if (pre) {
            if (
              isSecondDateBeforeFirst({
                fistDate: pre.endDate,
                secondDate: selectedDate[0],
              })
            ) {
              return { startDate: selectedDate[0], endDate: selectedDate[0] };
            }
            return { ...pre, startDate: selectedDate[0] };
          }
          return { startDate: selectedDate[0], endDate: selectedDate[0] };
        });
        setExistingDateRange(undefined);
      } else if (endDateEdit) {
        setDateRange((pre) => {
          if (pre) {
            if (
              isSecondDateBeforeFirst({
                fistDate: selectedDate[0],
                secondDate: pre.startDate,
              })
            ) {
              return { endDate: selectedDate[0], startDate: selectedDate[0] };
            }
            return { ...pre, endDate: selectedDate[0] };
          }
          return { endDate: selectedDate[0], startDate: selectedDate[0] };
        });
        setExistingDateRange(undefined);
      } else if (isCreate) {
        cancel();
        setDateRange({
          startDate: selectedDate[0],
          endDate: selectedDate[1],
        });
        setShowSaveUpdateButton(true);
        setExistingDateRange(undefined);
      }
    },
    [startDateEdit, endDateEdit, cancel, chooseExistingDate, isCreate],
  );

  const handleSignleDayNonRec = useCallback(
    (selectedDate: ICustomDates) => {
      if (chooseExistingDate(selectedDate)) return;
      if (
        settings?.ranges?.find(
          (item) =>
            getDifferenceOfTwoDays(
              new Date(),
              new Date(item?.startDate ?? ''),
            ) > 0,
        )
      ) {
        setIsCreate(false);
      }
      setExistingDateRange(undefined);
      setDateRange({
        startDate: selectedDate,
        endDate: selectedDate,
      });
    },
    [settings?.ranges, chooseExistingDate],
  );

  const getDayClassName = (date: ICustomDates) => {
    if (startDateEdit || endDateEdit) return '';
    if (date && dateIsWithinAnyRange(date)) {
      const item = settings?.ranges?.find(
        (item) => GetUiFormatedDate(item.startDate) === GetUiFormatedDate(date),
      );
      if (item?.status === SlotDayStatus.NOT_AVAILABLE)
        return 'react-datepicker__day--disabled highlighted-range current-disable-schedule';
      if (item?.status === SlotDayStatus.AVAILABLE) return 'highlighted-range';
    }
    return '';
  };

  const startEdit = (startDate: boolean) => {
    setStartDateEdit(startDate);
    setEndDateEdit(!startDate);
  };

  const renderDayContents = (day: number, date: Date): React.ReactNode => {
    if (!settings.ranges) return day;

    const item = settings.ranges.find(
      (item) => GetUiFormatedDate(item.startDate) === GetUiFormatedDate(date),
    );
    if (item) {
      // const duration = settings.duration - 1;
      const duration = getDifferenceOfTwoDays(item.startDate, item.endDate);
      return (
        <span
          onClick={() => chooseExistingDate(item.startDate, false)}
          className={`c-pointer ${duration ? 'highlighted-multiday-item' : ''}`}
        >
          {day}
          {duration ? <sup>+{duration}</sup> : null}
        </span>
      );
    }
    return day;
  };

  useEffect(() => {
    handleIntialSetOfData(false);
  }, [handleIntialSetOfData]);

  const handleReset = useCallback(
    (val: string, bool?: boolean) => {
      onDateSelect(val, true);
      setIsCreate(true);
      setTimeout(() => {
        setExistingDateRange(undefined);
        setDateRange(undefined);
      }, 100);
    },
    [onDateSelect],
  );

  const minDate = useMemo(() => {
    const date = new Date();
    return new Date(date.setDate(date.getDate() + 1));
  }, []);

  const signleDayRecSlotStartDay = useMemo(() => {
    if (
      sinDayRecInitStartDate &&
      dateRange?.startDate === sinDayRecInitStartDate
    ) {
      return slotScheduleData?.startDate;
    }
  }, [sinDayRecInitStartDate, slotScheduleData, dateRange]);

  return (
    <ScheduleCalendarInput
      refetchAsset={refetchAsset}
      dateRange={dateRange}
      existingDateRange={existingDateRange}
      onStartDateEditStart={() => startEdit(true)}
      onEndDateEditStart={() => startEdit(false)}
      onCancel={cancel}
      onResetCallBack={handleReset}
      isSave={isCreate}
      isFuruteData={!isSave}
      typeOfAsset={typeOfAsset}
      id={id}
      updateScheduleId={updateScheduleId}
      showInputActions={
        !disabledAllActions && settings.signleDay && settings.recurring
      }
      singleDayRecurring={settings.signleDay && settings.recurring}
      startDateEdit={startDateEdit}
      signleDayRecSlotStartDay={signleDayRecSlotStartDay}
      endDateEdit={endDateEdit}
      isButtonActive={!disabledAllActions && showSaveUpdateButton}
      hideDeleteButton={disabledAllActions}
    >
      <div className="sc-calender-container">
        <DateRangePicker
          selectsRange={
            (settings.signleDay && settings.recurring) || !settings.signleDay
          }
          monthsShown={2}
          minDate={minDate}
          selected={selectedDate}
          forceShowMonthNavigation
          startDate={dateRange?.startDate ?? null}
          endDate={dateRange?.endDate ?? null}
          onChange={handleDateChange}
          dayClassName={getDayClassName}
          renderDayContents={renderDayContents}
          inline
        />
      </div>
    </ScheduleCalendarInput>
  );
};

export default memo(ScheduleGroup);

import {
  GetDateInStringFormat,
  GetUiFormatedDate,
  getDifferenceOfTwoDays,
} from 'lib/helper/functional';
import { ICustomDates, IDateRangeProps } from './types';
import { SlotDayStatus, SlotScheduleResp } from '@/features/AssetDetails/types';
/* eslint-disable @nx/enforce-module-boundaries */
import { memo, useCallback, useEffect, useMemo, useState } from 'react';

import { AssestTypes } from 'types/asset';
import DaySlotTable from '@/features/AssetDetails/components/SlotSchedule/DaySlotTable';
import { ROLES } from '@/features/authentication/types';
import ScheduleGroup from './types/ScheduleGroup';
import SlotWiseActionButtons from './SlotWiseActionButtons';

export interface ISettingsProps {
  signleDay: boolean;
  recurring: boolean;
  duration: number;
  ranges: IDateRangeProps[];
}

interface ISlotScheduleProps {
  slotScheduleData?: SlotScheduleResp;
  isSave: boolean;
  typeOfAsset: AssestTypes;
  id: string;
  role: ROLES;
  disabledAllActions: boolean;
  minPrice?: number;
  maxPrice?: number;
  refetchAsset?: () => void;
}

const SlotSchedule = ({
  slotScheduleData,
  isSave,
  typeOfAsset,
  id,
  role,
  disabledAllActions,
  minPrice,
  maxPrice,
  refetchAsset,
}: ISlotScheduleProps) => {
  const [clickedDateId, setClickDateid] = useState<string>('');
  const [selectedDateString, setSelectedDateString] = useState<string>('');
  const [isHistoricalSelected, setIsHistoricalSelected] =
    useState<boolean>(false);
  const [selectedDate, setSelectedDate] = useState<ICustomDates>(null);
  const [updateScheduleId, setUpdateScheduleId] = useState<string>('');
  const settings = useMemo<ISettingsProps>(
    () => ({
      signleDay: !slotScheduleData?.isMultiday,
      recurring: !!slotScheduleData?.isRecurring,
      duration: slotScheduleData?.duration ?? 1,
      ranges: slotScheduleData?.schedule as IDateRangeProps[],
    }),
    [slotScheduleData],
  );

  const setSelectedDateWithId = (id: string) => {
    const data = slotScheduleData?.schedule.find((item) => item.id === id);
    if (data) {
      setSelectedDate(data.startDate);
      setIsHistoricalSelected(data.isHistorical);
      setSelectedDateString(
        `${
          slotScheduleData?.isMultiday
            ? GetDateInStringFormat(data.startDate) +
              ' to ' +
              GetDateInStringFormat(data.endDate)
            : GetDateInStringFormat(data.startDate)
        }`,
      );
    }
  };

  const setDateChange = useCallback(
    (id: string, forceReset?: boolean) => {
      if (id) {
        setUpdateScheduleId(id);
      }
      if (forceReset) {
        setUpdateScheduleId('');
      }
      setClickDateid(id);
      setSelectedDateWithId(id);
    },
    [slotScheduleData],
  );

  useEffect(() => {
    if (slotScheduleData?.schedule && slotScheduleData.schedule.length) {
      const data = slotScheduleData.schedule.find(
        (item) =>
          getDifferenceOfTwoDays(new Date(), new Date(item.startDate)) >= 0,
      );
      if (data && !clickedDateId) {
        setDateChange(data.id);
        setSelectedDateWithId(data.id);
      } else if (clickedDateId) {
        setDateChange(clickedDateId);
      } else {
        setDateChange('');
      }
    }
  }, [slotScheduleData]);

  const clickedDateStatus = useMemo(() => {
    return slotScheduleData?.schedule.find((item) => item.id === clickedDateId)
      ?.status;
  }, [slotScheduleData, clickedDateId]);

  return (
    <div className="sc-cal-container">
      <div className="calender-left-container">
        <div className="mb-3">
          {settings.signleDay &&
            settings.recurring &&
            slotScheduleData?.startDate &&
            slotScheduleData?.endDate && (
              <div className="existing-schedule">
                <p className="heading">Current Active Schedule:</p>
                <div className="slot-time">
                  <p>
                    <span>Start Date:</span>
                    <span className="form-input">
                      {GetUiFormatedDate(slotScheduleData?.startDate)}
                    </span>
                  </p>
                  <p>
                    <span>End Date:</span>
                    <span className="form-input">
                      {GetUiFormatedDate(slotScheduleData?.endDate)}
                    </span>
                  </p>
                </div>
              </div>
            )}
        </div>
        <ScheduleGroup
          disabledAllActions={disabledAllActions}
          slotScheduleData={slotScheduleData}
          isSave={isSave}
          selectedDate={selectedDate}
          setSelectedDate={setSelectedDate}
          typeOfAsset={typeOfAsset}
          id={id}
          settings={settings}
          selectedDateId={clickedDateId}
          updateScheduleId={updateScheduleId}
          onDateSelect={setDateChange}
          refetchAsset={refetchAsset}
        />
      </div>
      {clickedDateId && (
        <div className="calender-right-container">
          <div className="mb-4 d-flex align-items-center justify-content-between">
            <h2 className="admin-section-title">
              Selected date(s):{' '}
              <span className="sc-cal-selected-date">{selectedDateString}</span>
            </h2>
            <SlotWiseActionButtons
              hideDelete={
                (settings.signleDay && settings.recurring) ||
                !settings.recurring
              }
              isHistoricalSelected={isHistoricalSelected}
              disabledAllActions={disabledAllActions}
              selectedDateString={selectedDateString}
              typeOfAsset={typeOfAsset}
              slotId={clickedDateId}
              status={clickedDateStatus}
              deleteScheduleCallBack={() => setDateChange('', true)}
            />
          </div>
          <div className="slot-table-scroll">
            <DaySlotTable
              minPrice={minPrice}
              maxPrice={maxPrice}
              typeOfAsset={typeOfAsset}
              role={role}
              id={clickedDateId}
              assetId={id}
              hideActions={
                disabledAllActions ||
                isHistoricalSelected ||
                clickedDateStatus === SlotDayStatus.NOT_AVAILABLE
              }
              selectedDateString={selectedDateString}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default memo(SlotSchedule);

import {
  DateInputLabels,
  SlotDayStatus,
  SlotScheduleResp,
} from '@/features/AssetDetails/types';
import { Dispatch, SetStateAction, useEffect, useState } from 'react';

import { ADD } from '@/assets/images';
import { AssestTypes } from '@/types';
import { Button } from '@/React-Bootstrap';
import DateInputElement from './DateInputElement';
import { DateInputTypeEnum } from '@/features/AssetDetails/constant/static';
import ImageWithPlaceholder from '@/elements/ImageWithPlaceholder';
import { ROLES } from '@/features/authentication/types';

interface ScheduleDatesProps {
  scheduleData: SlotScheduleResp;
  role: ROLES;
  typeOfAsset: AssestTypes;
  id: string;
  setRefetch: Dispatch<SetStateAction<boolean>>;
}

const ScheduleDates: React.FC<ScheduleDatesProps> = ({
  scheduleData,
  role,
  typeOfAsset,
  id,
  setRefetch,
}: ScheduleDatesProps) => {
  const [dateInputType, setDateInputType] = useState<DateInputTypeEnum>(
    DateInputTypeEnum.ONE_INPUT,
  );
  const [numberOfElements, setNumberOfElements] = useState<number>(0);
  const [label, setLabel] = useState<string>('');

  useEffect(() => {
    setNumberOfElements(0);
    if (!scheduleData.isMultiday && scheduleData.isRecurring) {
      setDateInputType(DateInputTypeEnum.SINGLE_DAY_RANGE_INPUT);
      setLabel(DateInputLabels.forRangeInput);
    } else if (scheduleData.isMultiday && !scheduleData.isRecurring) {
      setDateInputType(DateInputTypeEnum.MULTIDAY_RANGE_INPUT);
      setLabel(DateInputLabels.forRangeInput);
    } else if (scheduleData.isMultiday && scheduleData.isRecurring) {
      setDateInputType(DateInputTypeEnum.MULTIPLE_RANGE_INPUT);
      setLabel(DateInputLabels.forRangeInput);
    } else {
      setDateInputType(DateInputTypeEnum.ONE_INPUT);
      setLabel(DateInputLabels.forSingleInput);
    }
  }, [scheduleData]);

  const handleAddButtonClick = () => {
    setNumberOfElements(1);
  };
  const handleDecButtonClick = () => {
    setNumberOfElements(0);
  };

  const renderDateInput = (item?: any, key?: string) => (
    <DateInputElement
      key={key}
      scheduleData={item}
      duration={scheduleData.duration}
      inputType={dateInputType}
      role={role}
      typeOfAsset={typeOfAsset}
      assetId={id}
      setRefetch={setRefetch}
      withSelection={numberOfElements === 1}
      handleDecButtonClick={handleDecButtonClick}
    />
  );

  return (
    <>
      <div className="schedule-calendor-section-date-label">
        <div className="form-label">{label ?? 'Select Date'}</div>
        {dateInputType === DateInputTypeEnum.MULTIPLE_RANGE_INPUT &&
          numberOfElements === 0 && (
            <Button
              type="button"
              className="image-container c-pointer btn-with-no-style image-upload-btn schedule-calendor-section-add-btn"
              onClick={handleAddButtonClick}
            >
              <ImageWithPlaceholder
                src={ADD}
                alt="Add"
                width={24}
                height={24}
                className="action-btn"
              />
            </Button>
          )}
      </div>

      {numberOfElements >= 1 && renderDateInput()}
      {(dateInputType === DateInputTypeEnum.SINGLE_DAY_RANGE_INPUT ||
        dateInputType === DateInputTypeEnum.MULTIDAY_RANGE_INPUT) &&
        scheduleData &&
        scheduleData.schedule &&
        scheduleData.schedule.length > 0 &&
        renderDateInput({
          id: scheduleData.schedule[0].id,
          startDate: scheduleData.startDate,
          endDate: scheduleData.endDate,
          status: SlotDayStatus.AVAILABLE,
        })}
      {dateInputType === DateInputTypeEnum.ONE_INPUT &&
        scheduleData &&
        scheduleData.schedule &&
        scheduleData.schedule.length > 0 &&
        renderDateInput({
          id: scheduleData.schedule[0].id,
          startDate: scheduleData.startDate,
          status: SlotDayStatus.AVAILABLE,
        })}
      {dateInputType === DateInputTypeEnum.MULTIPLE_RANGE_INPUT &&
        scheduleData.schedule &&
        scheduleData.schedule.map((item, index) =>
          renderDateInput(item, item.id),
        )}
      {scheduleData &&
        scheduleData.schedule &&
        scheduleData.schedule.length === 0 &&
        renderDateInput()}
    </>
  );
};

export default ScheduleDates;

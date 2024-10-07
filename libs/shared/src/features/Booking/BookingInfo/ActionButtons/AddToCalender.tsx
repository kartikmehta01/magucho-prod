import { CalendarOptions } from '@/features/rating/constant/static';
import { AddToCalendarButton } from 'add-to-calendar-button-react';
import { GetUiFormatedDateAsset } from 'lib/helper/functional';

const CalendarButton = ({
  label,
  shortDescription,
  startDate,
  endDate,
  startTime,
  endTime,
}: {
  label: string;
  shortDescription: string;
  startDate: string | Date | undefined;
  endDate: string | Date | undefined;
  startTime: string | undefined;
  endTime: string | undefined;
}) => {
  return (
    <AddToCalendarButton
      name={label}
      lightMode={'light'}
      size="2"
      description={shortDescription}
      startDate={GetUiFormatedDateAsset(startDate)}
      endDate={GetUiFormatedDateAsset(endDate)}
      startTime={startTime}
      listStyle="overlay"
      endTime={endTime}
      options={CalendarOptions}
      timeZone="Asia/Kolkata"
      buttonStyle="custom"
      hideIconButton
      customCss="/add-to-calender.css"
    ></AddToCalendarButton>
  );
};

export default CalendarButton;

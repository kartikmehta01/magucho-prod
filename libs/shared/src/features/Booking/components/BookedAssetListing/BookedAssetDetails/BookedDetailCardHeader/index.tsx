import { BookedAssetSchedule, BookingStatus } from '@/features/Booking/types';
import { CALANDERTODAY, TIME, TRAINING } from '@/assets/images';
import {
  getFormattedDateForView,
  getFormattedTimeForView,
  statusBackgroundColorMap,
  statusColorMap,
} from '@/features/Booking/constant/static';

import { AssestTypes } from '@/types';
import { EVENTS } from '@/assets/images';
import ImageWithPlaceholder from '@/elements/ImageWithPlaceholder';
import { TableStatusText } from '@/components/Table/TableStatusText';
import { bookingStatusColors } from 'constants/static';

export default function BookedDetailCardHeader({
  assetName,
  schedule,
  status,
  typeOfAsset,
  pickupTime,
}: {
  assetName: string;
  schedule: BookedAssetSchedule;
  status: BookingStatus;
  typeOfAsset: AssestTypes;
  pickupTime?: string;
}) {
  const pickupTimeString = pickupTime ? pickupTime : schedule.startTime ? `${schedule.startTime}` : null;
  return (
    <div className="list list-header">
      <div className="list-image">
        <ImageWithPlaceholder
          src={typeOfAsset === AssestTypes.EXPERIENCE ? EVENTS : TRAINING}
          alt="Camera"
          width={24}
          height={24}
        />
      </div>
      <div className="content">
        <p>{assetName}</p>
        <p className="time">
          <ImageWithPlaceholder
            src={CALANDERTODAY}
            alt="Calendar"
            height={16}
            width={16}
          />
          {schedule.startDate &&
            getFormattedDateForView(schedule.startDate, schedule.endDate)}
        </p>
        <p className="time">
          {schedule?.startTime && (
            <ImageWithPlaceholder
              src={TIME}
              alt="Time"
              width={16}
              height={16}
            />
          )}
          {pickupTimeString &&
            getFormattedTimeForView(pickupTimeString, schedule.endTime)}
          <TableStatusText
            backgroundColor={
              statusBackgroundColorMap[status] ||
              bookingStatusColors.PENDING.backgroundColor
            }
            color={statusColorMap[status]}
            label={status}
          />
        </p>
      </div>
    </div>
  );
}

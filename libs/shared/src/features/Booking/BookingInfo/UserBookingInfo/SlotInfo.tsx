/* eslint-disable @nx/enforce-module-boundaries */
import { BookedAssetSchedule } from '../../types';
import { generateLabel } from '../../constant/static';
import { get12HourFormatedTime } from 'lib/helper/functional';

const SlotInfo = ({ schedule, pickupTime }: { schedule: BookedAssetSchedule, pickupTime?: string }) => {
  return (
    <div className="invoice-section top-full-section slots-container">
      <h4>Slot Information</h4>
      <p>
        <span>Start Date:</span>

        <span>{`${generateLabel(schedule?.startDate)}`}</span>
      </p>
      <p>
        <span>End Date:</span>
        <span>{`${generateLabel(schedule?.endDate)}`}</span>
      </p>
      <p>
        <span>Start Time:</span>
        <span>{get12HourFormatedTime(pickupTime || schedule?.startTime)}</span>
      </p>
      <p>
        <span>End Time:</span>
        <span>{get12HourFormatedTime(schedule?.endTime)}</span>
      </p>
    </div>
  );
};

export default SlotInfo;

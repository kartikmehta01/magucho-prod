'use client';

import { useAppSelector } from '@/hooks';
import { AssestTypes } from '@/types';
import { generateLabel } from '../../constant/static';

export default function BookingInformation({
  startDate,
  endDate,
  typeOfAsset,
}: {
  startDate: string | Date;
  endDate: string | Date;
  typeOfAsset: AssestTypes;
}) {
  const { currentBooking } = useAppSelector((state) => state.bookingSlice);
  return (
    <div className="box">
      <div className="box-inner">
        <div className="title">START DATE</div>
        <div className="text">
          {typeOfAsset === AssestTypes.PRODUCT
            ? `${
                currentBooking?.startDate
                  ? currentBooking?.startDate
                  : (generateLabel(startDate) as string)
              }`
            : (generateLabel(startDate) as string)}
        </div>
      </div>
      <div className="box-inner">
        <div className="title">RETURN DATE</div>
        <div className="text">
          {typeOfAsset === AssestTypes.PRODUCT
            ? `${
                currentBooking?.endDate ? currentBooking?.endDate : 'ADD DATE'
              }`
            : (generateLabel(endDate) as string)}
        </div>
      </div>
    </div>
  );
}

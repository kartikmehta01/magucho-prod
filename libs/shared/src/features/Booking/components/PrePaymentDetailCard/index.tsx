import { generateLabel, getFormattedTimeForView } from '../../constant/static';

import { BookingAssetInfo } from '../../types';
import ImageWithPlaceholder from '@/elements/ImageWithPlaceholder';
import PriceBreakDown from './PriceBreakDown';
import { PriceCount } from '../BookingButton';
import { useAppSelector } from '@/hooks';

export default function PrePaymentDetailCard({
  assetInfo,
  priceDetails,
  totalPrice,
}: {
  assetInfo: BookingAssetInfo;
  priceDetails: PriceCount[];
  totalPrice?: { name: string; price: number };
}) {
  const { availabilityResponse, selectedSlot } = useAppSelector(
    (state) => state.bookingSlice,
  );

  return (
    <div className="booking-container pay-container">
      <div className="product-detail-container">
        <div className="product-image">
          <ImageWithPlaceholder
            src={availabilityResponse?.primaryImageUrl ?? assetInfo?.image}
            width={125}
            height={78}
            alt="Picture"
          />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div className="product-name">{assetInfo.name}</div>
          {availabilityResponse?.shortDescription && (
            <p
              className="agree-text"
              title={availabilityResponse.shortDescription}
            >
              {availabilityResponse.shortDescription}
            </p>
          )}
        </div>
      </div>
      {availabilityResponse && (
        <>
          <div className="divider" />
          <div className="header-with-btn">
            <p className="price">Selected Dates</p>
            <span>
              {generateLabel(
                availabilityResponse?.startDate,
                availabilityResponse?.endDate,
              )}
            </span>
          </div>
          {/* <div className="header-with-btn">
            <span>
              {generateLabel(
                availabilityResponse?.startDate,
                availabilityResponse?.endDate,
              )}
            </span>
          </div> */}
        </>
      )}
      {availabilityResponse &&
        availabilityResponse.startTime &&
        !selectedSlot?.isAllDay && (
          <>
            <div className="divider" />
            <div className="header-with-btn">
              <p className="price">Selected Slot</p>
              <span>
                {getFormattedTimeForView(
                  availabilityResponse.startTime,
                  availabilityResponse.endTime,
                )}
              </span>
            </div>
            {/* <div className="header-with-btn">
            <span>
              {getFormattedTime(
                availabilityResponse.startTime,
                availabilityResponse.endTime,
              )}
            </span>
          </div> */}
          </>
        )}
      <PriceBreakDown
        totals={availabilityResponse?.totals}
        totalPrice={priceDetails}
        quantity={assetInfo.bookingQuantity ? assetInfo.bookingQuantity : 0}
        typeOfAsset={assetInfo.typeOfAsset}
        bookingPrice={assetInfo.price}
        {...(totalPrice && {
          finalPayment: totalPrice,
        })}
      />
    </div>
  );
}

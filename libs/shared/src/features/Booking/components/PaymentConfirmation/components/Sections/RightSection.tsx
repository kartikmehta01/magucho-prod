import { memo } from 'react';
import PrePaymentDetailCard from '../../../PrePaymentDetailCard';
import { CheckAvailaibilityResp } from '@/features/AssetDetails/types';
import { PriceCount } from '../../../BookingButton';
import { BookingAssetInfo } from '@/features/Booking/types';
import { TofixedTheNumber } from 'lib/helper/functional';
interface RightSectionProps {
  assetInfo?: BookingAssetInfo;
  priceDetails?: PriceCount[];
  availabilityResponse?: CheckAvailaibilityResp;
}
const RightSection = memo(
  ({ assetInfo, priceDetails, availabilityResponse }: RightSectionProps) => {
    const calculateTotal = ({
      subTotal,
      taxAmount,
    }: {
      subTotal: number;
      taxAmount: number;
    }) => {
      const total = taxAmount + subTotal;
      return total;
    };

    return (
      <div className="detail-right sticky-top">
        {assetInfo && (
          <PrePaymentDetailCard
            assetInfo={assetInfo}
            priceDetails={priceDetails ? priceDetails : []}
            {...(availabilityResponse && {
              totalPrice: {
                name: 'Total After Tax',
                price: Number(
                  TofixedTheNumber(
                    `${calculateTotal({
                      subTotal: availabilityResponse.subTotal,
                      taxAmount: availabilityResponse.taxAmount,
                    })}`,
                  ),
                ),
              },
            })}
          />
        )}
      </div>
    );
  },
);

export default RightSection;

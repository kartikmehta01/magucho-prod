import { AssestTypes, AssetDetails } from '@/types';
import { removeBookingData, setBookingAsset } from '@/segments/booking.slice';
import { useAppDispatch, useAppSelector } from '@/hooks';
import { useEffect } from 'react';
import BookingInformation from '../../BookingInformation';
import { PriceCount } from '..';

interface PriceSummaryBlockProps {
  typeOfAsset: AssestTypes;
  asset: AssetDetails;
  isMobileView: boolean;
  totalPrice?: PriceCount[];
}

export default function PriceSummaryBlock({
  typeOfAsset,
  asset,
  isMobileView,
}: PriceSummaryBlockProps) {
  const { assetInfo } = useAppSelector((state) => state.bookingSlice);

  //   const { isLoggedIn } = useAppSelector((state) => state.loggedInUser);
  const dispatch = useAppDispatch();
  useEffect(() => {
    if (typeOfAsset && typeOfAsset !== AssestTypes.PRODUCT) {
      if (assetInfo?.slug === asset.slug) {
        return;
      }
      dispatch(removeBookingData());
      dispatch(
        setBookingAsset({
          id: asset.id,
          name: asset.name,
          image: asset.images[0].publicUrl,
          typeOfAsset: typeOfAsset,
          availableQuantity: asset.quantity,
          slug: asset.slug,
        }),
      );
    } else if (typeOfAsset === AssestTypes.PRODUCT) {
      dispatch(removeBookingData());
      dispatch(
        setBookingAsset({
          id: asset.id,
          name: asset.name,
          image: asset.images[0].publicUrl,
          typeOfAsset: typeOfAsset,
          slug: asset.slug,
        }),
      );
    }
  }, [
    asset.id,
    asset.images,
    asset.name,
    asset.quantity,
    asset.slug,
    dispatch,
    typeOfAsset,
  ]);
  return (
    <>
      {typeOfAsset === AssestTypes.PRODUCT && !isMobileView && (
        <BookingInformation
          startDate={asset.startDate}
          endDate={asset.endDate}
          typeOfAsset={typeOfAsset}
        />
      )}
    </>
  );
}

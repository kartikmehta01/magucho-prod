import { Button } from '@/React-Bootstrap';
import { APPLICATION_ENDPOINTS } from '@/constants';
import {
  CheckAvailabilityOptions,
  CheckoutPriceOption,
} from '@/features/AssetDetails/types';
import { useAppDispatch, useAppSelector } from '@/hooks';
import {
  setAvailaibilityResp,
  setBookingPriceDetails,
  setRefetchSchedule,
  setShowCalender,
} from '@/segments/booking.slice';
import { useCheckAssetAvailabilityMutation } from '@/service/assetScheduleApi';
import { showToast } from '@/toast';
import { useRouter } from 'next/navigation';
import { PriceCount } from '..';
import { useEffect } from 'react';
import { AssestTypes } from '@/types';
import WaitlistButton from '../WaitlistButton';

export default function AssetDependentBtn({
  typeOfAsset,
  checkAvailability,
  productSlugExist,
  isAvailable,
  setRefetchSlots,
}: {
  typeOfAsset: AssestTypes;
  checkAvailability: () => void;
  productSlugExist: () => boolean;
  isAvailable: () => boolean;
  setRefetchSlots?: () => void;
}) {
  const {
    currentBooking,
    selectedSlot,
    slotScheduling,
    slotPriceOptionSelected,
    assetInfo,
  } = useAppSelector((state) => state.bookingSlice);
  const dispatch = useAppDispatch();

  const { isLoggedIn } = useAppSelector((state) => state.loggedInUser);
  const router = useRouter();
  const scrollToCalenderInfo = () => {
    dispatch(setShowCalender(true));
  };
  const quantity = slotPriceOptionSelected
    ? slotPriceOptionSelected.priceOption.reduce(
        (accumulator, currentValue) => accumulator + currentValue.quantity,
        0,
      )
    : 0;
  const disableBookingButton =
    !slotScheduling ||
    !selectedSlot ||
    !slotPriceOptionSelected ||
    (selectedSlot &&
      selectedSlot.bookedQuantity + quantity > selectedSlot.quantity);
  const [checkAssetAvailability, availabilityResponse] =
    useCheckAssetAvailabilityMutation();
  const assetCheckout = () => {
    if (
      isLoggedIn &&
      selectedSlot &&
      slotScheduling &&
      slotPriceOptionSelected &&
      assetInfo
    ) {
      if (!isAvailable()) {
        return;
      }
      const curtomOptions: CheckoutPriceOption[] = [];
      slotPriceOptionSelected.priceOption.map((item) => {
        let customItem: CheckoutPriceOption = {
          priceOptionId: item.priceOptionId,
          quantity: item.quantity,
        };
        if (item.id) {
          customItem = {
            ...customItem,
            customPriceId: item.id,
          };
        }
        curtomOptions.push(customItem);
      });
      checkAssetAvailability({
        body: {
          assetType: typeOfAsset,
          assetId: assetInfo.id,
          scheduleId: slotScheduling.id,
          slotId: selectedSlot.id,
          options: curtomOptions,
        },
      });
    } else {
      showToast('error', 'Select Quantity first');
    }
  };
  const assetTypeDependentCall = () => {
    if (typeOfAsset === AssestTypes.PRODUCT) {
      checkAvailability();
      if (
        currentBooking?.startDate &&
        currentBooking?.endDate &&
        isLoggedIn &&
        productSlugExist()
      ) {
        router.push(APPLICATION_ENDPOINTS.CONFIRM_PAY);
      } else {
        scrollToCalenderInfo();
      }
    } else if (
      isLoggedIn &&
      selectedSlot &&
      slotScheduling &&
      slotPriceOptionSelected
    ) {
      assetCheckout();
    } else {
      checkAvailability();
    }
  };
  useEffect(() => {
    if (availabilityResponse.isError) {
      if ('data' in availabilityResponse.error) {
        showToast(availabilityResponse.error?.data?.message, 'error');

        dispatch(setRefetchSchedule(true));
      }
    }
    if (
      availabilityResponse.isSuccess &&
      availabilityResponse.data &&
      availabilityResponse.data.data &&
      availabilityResponse.data.data.options
    ) {
      showToast('Available', 'success');
      dispatch(setAvailaibilityResp(availabilityResponse.data.data));
      const priceCountDetail: PriceCount[] =
        availabilityResponse.data.data.options.map(
          (item: CheckAvailabilityOptions) => ({
            price: item.customPrice ?? item.price,
            noOfPrice: item.quantity,
            name: item.name,
          }),
        );

      priceCountDetail.length > 0 &&
        dispatch(setBookingPriceDetails(priceCountDetail));
      dispatch(setAvailaibilityResp(availabilityResponse.data.data));
      router.push(APPLICATION_ENDPOINTS.CONFIRM_PAY);
    } else if (availabilityResponse.isSuccess && availabilityResponse.data) {
      showToast('Not Available', 'error');
      return;
    }
  }, [availabilityResponse]);
  return selectedSlot &&
    selectedSlot?.quantity === selectedSlot?.bookedQuantity ? (
    <WaitlistButton
      setRefetchSlots={setRefetchSlots}
      slotId={selectedSlot?.id}
      isLoggedIn={isLoggedIn}
      typeOfAsset={typeOfAsset}
      isWaitlisted={selectedSlot?.isWaitlisted}
    />
  ) : (
    <Button
      variant="primary"
      className="w-100"
      onClick={assetTypeDependentCall}
      disabled={
        disableBookingButton || (availabilityResponse?.isLoading ?? false)
      }
    >
      {typeOfAsset === AssestTypes.PRODUCT &&
      currentBooking?.startDate &&
      currentBooking?.endDate
        ? isLoggedIn && productSlugExist()
          ? 'Book Now'
          : 'Reserve Now'
        : availabilityResponse?.isLoading
          ? 'Checking Availability...'
          : 'Reserve Now'}
    </Button>
  );
}

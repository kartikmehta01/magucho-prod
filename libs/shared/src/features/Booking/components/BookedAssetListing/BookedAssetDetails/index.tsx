'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { APPLICATION_ENDPOINTS } from '@/constants';
import { isDesktop } from 'react-device-detect';
import BookedDetailPageHeader from './BookedDetailPageHeader';
import { showToast } from '@/toast';
import BookedDetailCard from './BookedDetailCard';
import { bookingAPI, useGetBookingDetailsQuery } from '@/service/bookingApi';
import { useAppDispatch } from 'hooks/storeHook';
import { BOOKING_DETAILS } from 'constants/queryKey';

interface IBookedAssetDetailsProps {
  slug: string;
}

export default function BookedAssetDetails({ slug }: IBookedAssetDetailsProps) {
  const router = useRouter();

  const {
    data: bookingDetails,
    isError,
    error,
  } = useGetBookingDetailsQuery({
    id: slug,
  });
  const dispatch = useAppDispatch();
  const refetchBookingDetails = () => {
    dispatch(bookingAPI.util.invalidateTags([BOOKING_DETAILS]));
  };

  useEffect(() => {
    if (isDesktop) {
      router.push('/');
    }
  }, [router]);

  useEffect(() => {
    if (isError) {
      if ('data' in error) {
        showToast(error?.data?.message, 'error');
        router.push(APPLICATION_ENDPOINTS.VENDOR_MOBILE_BOOKINGS);
      }
    }
  }, [error, isError]);

  return (
    <div className="vendor-mobile-container">
      <BookedDetailPageHeader />
      {bookingDetails && (
        <BookedDetailCard
          refetchBookingDetails={refetchBookingDetails}
          bookedAsset={bookingDetails}
        />
      )}
    </div>
  );
}

'use client';

import {
  useGetBookingDetailsQuery,
  useGetrefundRequestsByIdQuery,
} from '@/service/bookingApi';

import { BookedAssetResp } from '@/features/Booking/types';
import BookingInfo from '@/features/Booking/BookingInfo';
import LoadingSpinner from '@/components/LoadingSpinner';
import { ROLES } from '@/features/authentication/types';
import { useEffect } from 'react';
import { useSearchParams } from 'next/navigation';

interface IAdminVendorBookingDetailsPros {
  slug: string;
  role: ROLES;
}

export default function AdminVendorBookingDetails({
  slug,
  role,
}: IAdminVendorBookingDetailsPros) {
  const {
    data: bookingDetails,
    isLoading,
    refetch,
  } = useGetBookingDetailsQuery(
    {
      id: slug,
    },
    {
      refetchOnMountOrArgChange: true,
    },
  );

  const params = useSearchParams();

  useEffect(() => {
    if (params?.get('activeTab')) {
      refetch();
    }
  }, [params?.get('activeTab'), refetch]);

  if (isLoading) {
    return <LoadingSpinner extraClass="listing-spinner" />;
  }
  return (
    <BookingInfo
      role={role}
      bookingItem={bookingDetails as BookedAssetResp}
      bookingDetailsId={bookingDetails?.id}
    />
  );
}

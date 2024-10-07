'use client';

import {
  useGetBookingDetailsQuery,
  useGetrefundRequestsByIdQuery,
} from '@/service/bookingApi';

import { APPLICATION_ENDPOINTS } from 'constants/endpoints';
import { BookedAssetResp } from '@/features/Booking/types';
import BookingInfoUser from '@/features/Booking/BookingInfo/UserBookingInfo';
import LoadingSpinner from '@/components/LoadingSpinner';
import { useRouter } from 'next/navigation';
import withAuth from 'hooks/withAuth';

interface IBookingDetailsProps {
  slug: string;
}

const BookingDetails = ({ slug }: IBookingDetailsProps) => {
  const router = useRouter();
  const { data, isLoading, isError } = useGetBookingDetailsQuery(
    { id: slug },
    { refetchOnMountOrArgChange: true },
  );
  const { data: refundItemDetails } = useGetrefundRequestsByIdQuery(
    { id: data?.id ?? '' },
    {
      skip: !data?.id,
      refetchOnMountOrArgChange: true,
    },
  );

  if (isLoading) {
    return <LoadingSpinner extraClass="listing-spinner" />;
  }

  if (isError) {
    router.push(APPLICATION_ENDPOINTS.HOME);
  }

  return (
    <div className="main-container">
      {data && data?.bookingNumber && (
        <BookingInfoUser
          bookingRefundItem={refundItemDetails}
          bookingItem={data as BookedAssetResp}
        />
      )}
    </div>
  );
};

export default withAuth<IBookingDetailsProps>(BookingDetails);

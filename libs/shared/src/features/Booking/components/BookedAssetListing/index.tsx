'use client';

import { useEffect, useState } from 'react';

import { isDesktop } from 'react-device-detect';
import AllBookedAsset from './AllBookedAsset';
import BookingHeader from './BookingHeader';
import QrCodeReader from '@/features/QRcode/components/QrCodeReader';
import { ROLES } from '@/features/authentication/types';
import { useGetBookingDateRangeQuery } from '@/service/bookingApi';
import { useRouter } from 'next/navigation';
import withAuth from 'hooks/withAuth';

interface IBookedAssetListingProps {
  forMobile?: boolean;
  role: ROLES;
}

const BookedAssetListing = ({
  forMobile = true,
  role,
}: IBookedAssetListingProps) => {
  const [startScan, setStartScan] = useState(false);
  const router = useRouter();
  const [isMobile, setIsMobile] = useState<boolean>(forMobile);
  const { data } = useGetBookingDateRangeQuery({});

  useEffect(() => {
    if (isDesktop && forMobile) {
      if (role === ROLES.vendor) {
        router.push('/');
      }
      setIsMobile(false);
    } else if (!isDesktop) {
      setIsMobile(true);
    }
  }, [router, forMobile]);

  return (
    <div
      className={`vendor-mobile-container ${
        role === ROLES.user ? 'main-container with-subheader' : ''
      }`}
    >
      {isMobile && role === ROLES.vendor && <BookingHeader />}
      <AllBookedAsset
        role={role}
        setStartScan={setStartScan}
        dateRangeOptions={data?.bookingRange}
        forMobile={isMobile}
        scheduleDateRangeOptions={data?.scheduleRange}
      />
      {startScan && isMobile && role === ROLES.vendor && (
        <QrCodeReader stopScan={() => setStartScan(false)} />
      )}
    </div>
  );
};

export default withAuth<IBookedAssetListingProps>(BookedAssetListing);


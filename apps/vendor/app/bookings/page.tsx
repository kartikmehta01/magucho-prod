'use client';

import 'assets/style/vendor-styles';

import { useRouter, useSearchParams } from 'next/navigation';

import BookingTable from '@/features/Booking/BookingsTable';
import Icon from '@/components/Icon';
import { ROLES } from '@/features/authentication/types';

export default function BookingPage() {
  const params = useSearchParams();
  const router = useRouter();
  return (
    <>
      <div className="header-container">
        <span className="my-2 history-back-button">
          {(params.get('starteDate') ||
            params.get('startEndTime') ||
            params.get('slotId')) && (
            <span className="m-2 c-pointer" onClick={router.back}>
              <Icon name="keyboard_backspace" width={18} height={18} />
            </span>
          )}
        </span>
        <h1 className="page-header">Bookings</h1>
        <div>
          {params.get('starteDate') && (
            <p>
              <b>Start Date:</b> {params.get('starteDate') ?? ''}
            </p>
          )}
          {params.get('startEndTime') && (
            <p>
              <b>Slot:</b> {params.get('startEndTime')}
            </p>
          )}
        </div>
      </div>
      <div className="tab-content">
        <div className="vendor-table-scroll">
          <BookingTable role={ROLES.vendor} removeHeaderKey={['phoneNumber']} />
        </div>
      </div>
    </>
  );
}

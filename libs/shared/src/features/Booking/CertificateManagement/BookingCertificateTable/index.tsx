import { useGetAllCertificatesQuery } from '@/service/certificateApi';

import { AssestTypes } from '@/types';
import BookingDetailsActions from '../../BookingInfo/ActionButtons/BookingActions';
import { BookingStatus } from '../../types';
import { CertificateTableHeaders } from './Column';
import { ROLES } from '@/features/authentication/types';
import { Table } from '@/components/Table';
import { useAppDispatch } from 'hooks/storeHook';

const BookingCertificateTable = ({
  bookingId,
  role,
  assetType,
}: {
  bookingId: string;
  role: ROLES;
  assetType: AssestTypes;
}) => {
  const dispatch = useAppDispatch();
  const { data } = useGetAllCertificatesQuery(
    { id: bookingId },
    {
      skip: !bookingId,
    },
  );

  return (
    <>
      {role === ROLES.vendor && (
        <div className="booking-summery-container justify-content-end">
          <div
            className="btn-container m-0 p-0"
            style={{ backgroundColor: 'none' }}
          >
            <BookingDetailsActions
              status={BookingStatus.COMPLETED}
              bookingId={bookingId}
              assetType={assetType}
            />
          </div>
        </div>
      )}
      <Table columns={CertificateTableHeaders} rows={data ?? []} />
    </>
  );
};

export default BookingCertificateTable;

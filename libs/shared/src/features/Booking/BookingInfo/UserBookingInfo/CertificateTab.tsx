import DropDown from './DropDown';
import {
  CertificateApi,
  useGetAllCertificatesQuery,
} from '@/service/certificateApi';
import { useAppDispatch } from 'hooks/storeHook';
import { GET_ALL_CERTIFICATES } from 'constants/queryKey';
import BookingCertificateTableUser from '../../CertificateManagement/BookingCertificateTable/BookingCertificateTableUser';
const CertificateTab = ({ bookingId }: { bookingId: string }) => {
  const dispatch = useAppDispatch();
  const { data } = useGetAllCertificatesQuery(
    { id: bookingId },
    {
      skip: !bookingId,
    },
  );
  const refetchBookingCertificates = () => {
    dispatch(CertificateApi.util.invalidateTags([GET_ALL_CERTIFICATES]));
  };
  return (
    <div className="booking-summery-container with-table">
      <DropDown
        children={
          bookingId && <BookingCertificateTableUser data={data ?? []} />
        }
        refetch={refetchBookingCertificates}
        label="View Certificates"
      />
    </div>
  );
};

export default CertificateTab;

import { APPLICATION_ENDPOINTS } from '@/constants';
import { BACK } from '@/assets/images';
import { Button } from 'react-bootstrap';
import ImageWithPlaceholder from '@/elements/ImageWithPlaceholder';
import { useRouter } from 'next/navigation';

export default function BookedDetailPageHeader() {
  const router = useRouter();
  return (
    <div className="vendor-header vendor-detail-header">
      <Button
        variant="link"
        onClick={() => {
          router.push(APPLICATION_ENDPOINTS.VENDOR_MOBILE_BOOKINGS);
        }}
      >
        <ImageWithPlaceholder src={BACK} alt="Back" width={24} height={24} />
        View Bookings
      </Button>
      {/* <ImageWithPlaceholder src={MORE} alt="More" width={24} height={24} /> */}
    </div>
  );
}

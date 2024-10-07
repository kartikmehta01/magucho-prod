import { APPLICATION_ENDPOINTS } from 'constants/endpoints';
import { BookedAssetResp } from '../types';
import CustomImage from '@/elements/ImageWithPlaceholder';
import { DEFAULT_COMPANY } from '@/constants';
import Link from 'next/link';
import { PRODUCTIMAGE } from '@/assets/images';

interface IBookingDetailsProps {
  bookingItem: BookedAssetResp;
}

export const BookingAssetDetails = ({ bookingItem }: IBookingDetailsProps) => {
  return (
    <div className="image-with-text">
      <div className="image-container">
        <CustomImage
          src={bookingItem.assetPrimaryImage ?? PRODUCTIMAGE}
          alt="product"
          height={70}
          width={100}
        />
      </div>
      <div className="content">
        <p className="title">{bookingItem.assetName}</p>
        <p className="des">{bookingItem.shortDescription ?? 'NA'}</p>
        <p>
          <strong>Sold by:</strong>
          <Link
            target="_blank"
            href={`${APPLICATION_ENDPOINTS.COMANY_DETAILS.replace(
              ':slug',
              bookingItem.companySlug ?? DEFAULT_COMPANY.companySlug,
            )}`}
            className="link"
            title={bookingItem.companyName ?? DEFAULT_COMPANY.compnayName}
          >
            {bookingItem.companyName ?? DEFAULT_COMPANY.compnayName}
          </Link>
        </p>
      </div>
    </div>
  );
};

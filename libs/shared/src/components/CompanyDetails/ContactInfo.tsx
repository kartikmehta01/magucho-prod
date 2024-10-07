import {
  CompanyProfileInfoType,
  ICompanyAddress,
  ICompanyContacts,
} from '@/types';
import { EMAIL, PHONE, PlaceholderImage, STARRATING } from '@/assets/images';

import AlternateContactItem from './AlternateContactItem';
import CustomImage from 'elements/ImageWithPlaceholder';
import Link from 'next/link';
import { ensureHttpPrefix } from 'lib/helper/functional';
import { useMemo } from 'react';

const ContactInfo = ({
  profileData,
}: {
  profileData: CompanyProfileInfoType;
}) => {
  const addressDetail: ICompanyAddress | undefined = useMemo(
    () => profileData?.companyAddresses.find((item) => item.isVerified),
    [profileData],
  );
  return (
    <>
      <div className="vendor-profile-container">
        <div className="image-with-text">
          <CustomImage
            alt={profileData?.logo?.publicUrl ?? PlaceholderImage}
            height={70}
            width={100}
            src={profileData?.logo?.publicUrl ?? PlaceholderImage}
            className="vendor-image"
          />
          <div className="content">
            <h2 className="profile-title">{profileData?.displayName}</h2>
            {profileData?.website && (
              <p>
                Visit the
                <Link
                  href={ensureHttpPrefix(profileData?.website)}
                  target="_blank"
                  title="Go to"
                  className="link"
                >
                  {profileData?.website}
                </Link>
              </p>
            )}
            {profileData?.avgRating !== 0 && (
              <p className="mt-2">
                <span className="rating-pill">
                  <CustomImage
                    src={STARRATING}
                    alt="Rating"
                    width={11}
                    height={11}
                  />
                  {profileData?.avgRating?.toFixed(1)}
                </span>
              </p>
            )}
          </div>
        </div>

        <div className="social-link">
          {profileData?.contactNumber && (
            <div className="icon-with-text">
              <CustomImage src={PHONE} alt="Phone" width={36} height={36} />
              <Link href={`tel:${profileData.contactNumber}`} title="Call us">
                {profileData?.contactNumber
                  ? profileData?.countryCode + ' ' + profileData?.contactNumber
                  : '-'}
              </Link>
            </div>
          )}
          {profileData?.email && (
            <div className="icon-with-text">
              <CustomImage src={EMAIL} alt="Email" width={36} height={36} />
              <Link href={`mailto:${profileData?.email}`} title="Email us">
                {profileData?.email ?? '-'}
              </Link>
            </div>
          )}
        </div>
      </div>
      <div className="vendor-profile-container info-section">
        <div className="w-100 mb-4">
          <h4 className="title">About Seller</h4>
          <p>{profileData?.description}</p>
        </div>
        <div className="w-100 mb-4">
          <h5 className="title">Contact</h5>
          {profileData?.companyContacts?.map((ele: ICompanyContacts) => {
            return <AlternateContactItem key={ele.id} contacts={ele} />;
          })}
        </div>
        {addressDetail && (
          <div className="w-100">
            <div className="address"></div>

            <p>
              <h5 className="title">Address</h5>
              <span>{addressDetail?.streetAddress},</span>
              <span>{addressDetail?.city},</span>
              <span>
                {addressDetail?.state} - {addressDetail?.postalCode}
              </span>
            </p>
          </div>
        )}
      </div>
    </>
  );
};

export default ContactInfo;

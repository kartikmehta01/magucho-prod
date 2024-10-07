'use client';

import { BGTILE, EDIT } from '@/assets/images';
import { Button, Col, Row } from '@/React-Bootstrap';
import { CompanyType, VendorDetails } from '@/features/VendorCreation/types';
import { Dispatch, SetStateAction } from 'react';

import { APIS_ENDPOINTS } from '@/constants';
import BusinessIndustry from '@/features/admin/components/businessIndustry';
import CustomImage from 'elements/ImageWithPlaceholder';
import ImageWithPlaceholder from '@/elements/ImageWithPlaceholder';
import { ROLES } from '@/features/authentication/types';
import { RequestManagementStatus } from '@/features/admin/types';
import { TYPE_OF_ORGANISATION } from 'constants/dummyData';
import { User } from 'types/user';
import VerifiedDocStatus from './VerifiedDocStatus';
import { useGetDocumentsQuery } from '@/service/vendorApiServices/kycManagement';
import ProfileInfoStep1 from '@/features/vendor/ProfileInfo/steps/ProfileInfoStep1';

interface VendorInfoViewOnlyProps {
  vendorDetails?: User | VendorDetails;
  companyDetails?: CompanyType;
  edit: Dispatch<SetStateAction<boolean>>;
  role: ROLES;
  isKybRequired: boolean;
  isEditable: boolean;
  status: string;
  isIdentityVerified?: boolean;
  isAddressVerified?: boolean;
}

export interface IValidateDocItem {
  idNumber: string;
  validates: string;
  kycType: string;
}

const VendorInfoViewOnly = ({
  vendorDetails,
  companyDetails,
  edit,
  role,
  status,
  isEditable = true,
  isKybRequired = true,
  isIdentityVerified = false,
  isAddressVerified = false,
}: VendorInfoViewOnlyProps) => {
  const { data } = useGetDocumentsQuery(
    {
      url: APIS_ENDPOINTS.kyc.DOCUMENTS,
      companyId: companyDetails?.id,
    },
    {
      skip: companyDetails && companyDetails.id ? false : true,
    },
  );
  return (
    <div
      style={{ boxShadow: 'none' }}
      className="product-info product-info-admin"
    >
      {status === RequestManagementStatus.APPROVED &&
        role !== ROLES.admin &&
        isEditable && (
          <Button
            style={{ float: 'right' }}
            className="modal-btn"
            variant="link"
            onClick={() => {
              edit((pre) => !pre);
            }}
          >
            <ImageWithPlaceholder
              src={EDIT}
              height={20}
              width={20}
              alt="edit"
            />
          </Button>
        )}
      {companyDetails && !isKybRequired && (
        <>
          <div className="header-with-btn mb-3">
            <div className="inner-title mb-0">Company Details</div>
          </div>
          <Row>
            <Col md={12}>
              <p>
                <span>Type of Organization</span> -{' '}
                {
                  TYPE_OF_ORGANISATION.find(
                    (item) => item.value === companyDetails?.organizationType,
                  )?.label
                }
              </p>
            </Col>
          </Row>
          <div className="divider" />
          <Row>
            <Col md={2}>
              <div className="business-logo-container">
                <p>
                  <span>Business logo</span>
                </p>
                <div className="image-container">
                  <CustomImage
                    src={companyDetails?.logo?.publicUrl ?? BGTILE}
                    alt="logo"
                    width={80}
                    height={80}
                    className="business-logo"
                  />
                </div>
              </div>
            </Col>
            <Col md={2}>
              <div className="image-container">
                <ProfileInfoStep1
                  isOnlySignature={true}
                  cancle={() => ''}
                  companyDetails={companyDetails}
                />
              </div>
            </Col>
            <Col md={8}>
              <Row>
                <Col md={6}>
                  <p>
                    <span>Business Name</span> - {companyDetails?.name}
                  </p>
                  <p>
                    <span>Display Name</span> - {companyDetails?.displayName}
                  </p>
                  <p>
                    <span>Business Email</span> - {companyDetails?.email}
                  </p>
                </Col>
                <Col md={6}>
                  <p>
                    <span>Registered Phone Number</span> -{' '}
                    {companyDetails?.countryCode}{' '}
                    {companyDetails?.contactNumber ?? 'Not Available'}
                  </p>
                  <p>
                    <span>Website</span> - {companyDetails?.website}
                  </p>
                  <p>
                    <span>Business Industry</span> -{' '}
                    <BusinessIndustry
                      name=""
                      required={false}
                      labelFor={companyDetails?.businessIndustry}
                    />
                  </p>
                </Col>
              </Row>
            </Col>
            <Col md={12}>
              <p>
                <span>Description</span> - {companyDetails?.description}
              </p>
            </Col>
          </Row>
        </>
      )}
      {vendorDetails?.id && !isKybRequired && (
        <>
          <div className="divider" />
          <div className="inner-title">Company Admin Details</div>
          <Row>
            <Col md={6}>
              <p>
                <span>Email</span> - {vendorDetails?.email}
              </p>
              <p>
                <span>Contact Number</span> -{' '}
                {vendorDetails?.countryCode + '' + vendorDetails?.contactNumber}
              </p>
            </Col>
            <Col md={6}>
              <p>
                <span>First Name</span> - {vendorDetails?.firstName}
              </p>
              <p>
                <span>Last Name</span> - {vendorDetails?.lastName}
              </p>
            </Col>
          </Row>
        </>
      )}
      {isKybRequired && (
        <>
          <div className="divider" />
          <div className="inner-title">KYB Details</div>
          {data?.approvedVerificationList.map((item: IValidateDocItem) => (
            <VerifiedDocStatus key={item.idNumber} item={item} />
          ))}
          {!data?.isIdentityVerified && !isIdentityVerified && (
            <Row>
              <Col md={8}>
                <div
                  className="mb-3"
                  style={{
                    color: 'gray',
                  }}
                >
                  Identity Not Verified
                </div>
              </Col>
            </Row>
          )}
          {!data?.isIdentityVerified && !isAddressVerified && (
            <Row>
              <Col md={8}>
                <div
                  className="mb-3"
                  style={{
                    color: 'gray',
                  }}
                >
                  Address Not Verified
                </div>
              </Col>
            </Row>
          )}
        </>
      )}
    </div>
  );
};

export default VendorInfoViewOnly;

'use client';

import 'assets/style/vendor-styles';

import { ADMIN_MODAL_CONTENT, ButtonTexts } from 'constants/static';
import { Badge, Button, Col, Row } from '@/React-Bootstrap';
import { useCallback, useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';

import { APIS_ENDPOINTS } from 'constants/endpoints';
import ConfirmationModal from '@/components/ConfirmationModal';
import { GetDateInStringFormat } from 'lib/helper/functional';
import Icon from '@/components/Icon';
import ImageWithPlaceholder from '@/elements/ImageWithPlaceholder';
import LoadingSpinner from '@/components/LoadingSpinner';
import ProfilePic from '@/components/Profile/ProfilePic';
import { TableStatusText } from '@/components/Table/TableStatusText';
import { User } from 'types/user';
import { VERIFIED } from '@/assets/images';
import VendorKycTableListing from '@/features/vendor/components/VendorKycTableListing';
import { useGetUserDetailsInfoMutation } from '@/service/userApi';
import useResponse from 'hooks/useResponse';
import { useUpdateUsersStatusMutation } from '@/service/adminApiServices/usersManagement';

export default function UsersManagement() {
  const params = useParams();
  const router = useRouter();
  const slug = params['slug'];
  const [profileInfo, setProfileInfo] = useState<User>();
  const [showConfirmationModal, setShowConfirmationModal] =
    useState<boolean>(false);
  const [title, setTitle] = useState<string>('');
  const [content, setContent] = useState<string>('');

  const [getDetailsInfo, response] = useGetUserDetailsInfoMutation();
  const [updateUser, responseForUpdate] = useUpdateUsersStatusMutation();

  useEffect(() => {
    if (slug) {
      getDetailsInfo(slug);
    }
  }, [slug, getDetailsInfo]);
  const handleSuccessCallback = useCallback(() => {
    setShowConfirmationModal(false);
    if (slug) {
      getDetailsInfo(slug);
    }
  }, [slug, getDetailsInfo]);
  const { isLoading: updateLoading } = useResponse({
    response: responseForUpdate,
    ShowErrorToast: true,
    ShowSuccessToast: true,
    handleSuccessCallback: handleSuccessCallback,
  });
  const { isLoading, data } = useResponse({
    response: response,
    ShowErrorToast: true,
  });

  useEffect(() => {
    if (data) {
      setProfileInfo(data);
    }
  }, [data]);

  const handleModalOpenAction = useCallback(() => {
    setShowConfirmationModal(true);
    if (profileInfo?.isActive) {
      setTitle(ADMIN_MODAL_CONTENT.USERS.DISABLE.title);
      setContent(ADMIN_MODAL_CONTENT.USERS.DISABLE.content);
    } else {
      setTitle(ADMIN_MODAL_CONTENT.USERS.ENABLE.title);
      setContent(ADMIN_MODAL_CONTENT.USERS.ENABLE.content);
    }
  }, [profileInfo?.isActive]);

  const handleAction = useCallback(() => {
    updateUser({ id: slug, status: !profileInfo?.isActive });
  }, [profileInfo?.isActive, slug]);

  if (isLoading) {
    return <LoadingSpinner extraClass="listing-spinner" />;
  }

  return (
    <>
      <div className="header-container">
        <h1 className="page-header with-back-btn">
          <span
            className="material-symbols-outlined c-pointer"
            onClick={() => router.back()}
          >
            <Icon name="keyboard_backspace" width={22} height={22} />
          </span>
          {profileInfo?.firstName} {profileInfo?.lastName} &nbsp;{' '}
          <TableStatusText
            backgroundColor={profileInfo?.isActive ? '#006826' : '#C30000'}
            color={'white'}
            label={profileInfo?.isActive ? 'Active' : 'InActive'}
          />
        </h1>
        <div>
          <Button
            variant="outline-danger"
            onClick={() => {
              handleModalOpenAction();
            }}
            style={{
              borderColor: profileInfo?.isActive ? 'red' : 'green',
              color: profileInfo?.isActive ? 'red' : 'green',
            }}
            className="btn-sm"
          >
            {profileInfo?.isActive ? 'Deactivate' : 'Activate'}{' '}
          </Button>
        </div>
      </div>
      <div className="product-info product-info-admin">
        <div className="inner-title">Personal Details</div>
        <Row>
          <Col md={12}>
            <p>
              <span>Username</span> - {profileInfo?.userName}
            </p>
          </Col>
        </Row>
        <div className="divider" />
        <Row>
          <Row>
            <Col md={2}>
              <div className="business-logo-container">
                <p>
                  <span>Profile Picture</span>
                </p>
                <div className="image-container profile-container">
                  {profileInfo?.firstName && (
                    <div className="photo-section">
                      <div className="user-image">
                        <div className="user-badge">
                          {' '}
                          <ProfilePic user={profileInfo} />{' '}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </Col>
            <Col md={5}>
              <p>
                <span>
                  Email{' '}
                  {profileInfo?.isEmailVerified && (
                    <Badge bg="success">
                      <ImageWithPlaceholder
                        src={VERIFIED}
                        alt="Verified"
                        width={13}
                        height={13}
                      />
                    </Badge>
                  )}
                </span>{' '}
                - {profileInfo?.email ?? 'No Available'}
              </p>
              <p>
                <span>First Name</span> -{' '}
                {profileInfo?.firstName ?? 'Not Available'}
              </p>
              <p>
                <span>Marital status</span> -{' '}
                {profileInfo?.userDetails?.maritalStatus ?? 'Not Available'}
              </p>
              <p>
                <span>interests</span> -{' '}
                {profileInfo?.userDetails?.interests?.join(' , ') ??
                  'Not Available'}
              </p>
              <p>
                <span>Is Kyc verified</span> -{' '}
                {profileInfo?.isKycVerified ? (
                  <Badge bg="success">
                    <ImageWithPlaceholder
                      src={VERIFIED}
                      alt="Verified"
                      width={13}
                      height={13}
                    />
                  </Badge>
                ) : (
                  <>Not verified</>
                )}
              </p>
            </Col>
            <Col md={5}>
              <p>
                <span>
                  Phone Number{' '}
                  {profileInfo?.isPhoneVerified && (
                    <Badge bg="success">
                      <ImageWithPlaceholder
                        src={VERIFIED}
                        alt="Verified"
                        width={13}
                        height={13}
                      />
                    </Badge>
                  )}
                </span>{' '}
                - {profileInfo?.countryCode}{' '}
                {profileInfo?.contactNumber ?? 'Not Available'}
              </p>

              <p>
                <span>Last Name</span> -{' '}
                {profileInfo?.lastName ?? 'Not Available'}
              </p>
              <p>
                <span>DOB (Date of Birth)</span> -{' '}
                {profileInfo?.dateOfBirth
                  ? GetDateInStringFormat(profileInfo?.dateOfBirth)
                  : 'Not Available'}
              </p>
              <p>
                <span>Children</span> -{' '}
                {profileInfo?.userDetails?.children ?? 'Not Available'}
              </p>
            </Col>
          </Row>
        </Row>
        <div className="divider" />
        <div className="inner-title">KYC Table</div>
        {profileInfo?.id ? (
          <VendorKycTableListing
            id={profileInfo.id}
            url={APIS_ENDPOINTS.kyc.KYC_DATA_USER}
            resetUrl={APIS_ENDPOINTS.kyc.RESET_COUNT_USER}
          />
        ) : (
          <></>
        )}
      </div>
      <ConfirmationModal
        disabled={updateLoading}
        title={title}
        content={content}
        open={showConfirmationModal}
        YesButtonText={updateLoading ? ButtonTexts.UPDATING : ButtonTexts.YES}
        onClose={() => setShowConfirmationModal(false)}
        onYes={handleAction}
      />
    </>
  );
}

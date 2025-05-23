import { Button, Col, Container, Form, Nav, Row } from '@/React-Bootstrap';
import { useEffect, useState } from 'react';
import {
  useGetReferralAssetCodeMutation,
  useMakeReferralAssetMutation,
} from '@/service/referralApi';
import { useCreateDigiLockerUrlMutation, useVerifyEAadhaarMutation } from '@/service/digiLockerApi';

import ConfirmationModal from '@/components/ConfirmationModal';
import CopyToClipboardButton from '@/components/CopyToClipboard';
import MultiEmailInput from '@/elements/MultiEmailInput';
import { ROLES } from '@/features/authentication/types';
import { ReferralAssetUrl } from '../../types';
import { showToast } from '@/toast';
import KYCButton from '../KYCButton';

enum RadioType {
  REFERRAL = 'referral',
  PUBLIC = 'public',
}

type AssetRequestProp = {
  slug: string;
  typeOfAsset: string;
  role: ROLES;
};

export default function AssetRequest({
  slug,
  typeOfAsset,
  role,
}: AssetRequestProp) {
  const [makeReferralAsset, response] = useMakeReferralAssetMutation();
  const [getReferralAssetCode, getResponse] = useGetReferralAssetCodeMutation();
  const [createDigiLockerUrl, digiLockerResponse] = useCreateDigiLockerUrlMutation();
  const [verifyEAadhaar, verifyResponse] = useVerifyEAadhaarMutation();
  const [referralUrl, setReferralUrl] = useState<string>();
  const [changeToReferral, setChangeToReferral] = useState<boolean>(false);
  const [showConfirmation, setShowConfirmation] = useState<boolean>(false);
  const [prevContent, setPrevContent] = useState<boolean>(false);
  const [emails, setEmails] = useState<string[]>([]);
  const [radioTypeAsset, setRadioTypeAsset] = useState<string>();
  const [isPublic, setIsPublic] = useState<boolean>(true);
  const [isAll, setIsAll] = useState<boolean>(true);
  const [accessType, setAccessType] = useState<string>('email');
  const [digiLockerWindow, setDigiLockerWindow] = useState<Window | null>(null);
  const [lastRequestId, setLastRequestId] = useState<string>('');

  const handleRequest = (val: boolean) => {
    if (val) {
      setRadioTypeAsset(RadioType.REFERRAL);
    } else {
      setRadioTypeAsset(RadioType.PUBLIC);
    }
    setChangeToReferral(val);
  };

  useEffect(() => {
    let url = ReferralAssetUrl[typeOfAsset];
    url = url.replace('{slug}', slug);
    getReferralAssetCode({
      url,
    });
  }, []);

  const handleSubmit = () => {
    if (prevContent === changeToReferral && emails.length === 0 && !isAll) {
      return;
    }
    let url = ReferralAssetUrl[typeOfAsset];
    url = url.replace('{slug}', slug);
    const requestBody = {
      url,
      isRequestOnly: changeToReferral,
      isPublic,
      all: isAll
    };
    
    console.log('Request body:', requestBody);

    if (changeToReferral === false) {
      makeReferralAsset(requestBody);
      return;
    }
    const referralRequestBody = {
      ...requestBody,
      whitelistedEmails: isAll ? [] : emails,
    };
    console.log('Referral request body:', referralRequestBody);
    makeReferralAsset(referralRequestBody);
  };

  useEffect(() => {
    if (response.isError && 'data' in response.error) {
      showToast(response.error.data.message, 'error');
      return;
    }

    if (response.isSuccess && response.data.message) {
      showToast(response.data.message, 'success');
      const data = response.data.data;
      setPrevContent(data?.isRequestOnly || false);
      setRadioTypeAsset(
        data?.isRequestOnly ? RadioType.REFERRAL : RadioType.PUBLIC,
      );
      setReferralUrl(data?.isRequestOnly ? data?.referralUrl || '' : '');
      setEmails([]);
    }
  }, [response]);

  useEffect(() => {
    if (getResponse.isSuccess && getResponse.data.message) {
      const data = getResponse.data.data;
      if (data?.isRequestOnly) {
        setPrevContent(data.isRequestOnly);
        setChangeToReferral(data.isRequestOnly);
        setReferralUrl(data.referralUrl || '');
        setRadioTypeAsset(RadioType.REFERRAL);
        setAccessType('email');
        setIsAll(true);
        setEmails([]);
      } else {
        setPrevContent(false);
        setChangeToReferral(false);
        setReferralUrl('');
        setRadioTypeAsset(RadioType.PUBLIC);
        setAccessType('email');
        setIsAll(true);
        setEmails([]);
      }
    }
  }, [getResponse]);

  useEffect(() => {
    // Check if the DigiLocker window was closed
    const checkWindow = setInterval(() => {
      if (digiLockerWindow && digiLockerWindow.closed) {
        console.log('DigiLocker tab was closed');
        console.log('Calling verify API');
        
        if (lastRequestId) {
          verifyEAadhaar({
            requestId: lastRequestId,
            consent: true,
            timestamp: new Date().toISOString()
          }).unwrap()
            .then((response) => {
              console.log('Verification response:', response);
              showToast('KYC verification successful', 'success');
            })
            .catch((error) => {
              console.error('Verification error:', error);
              showToast('Failed to verify KYC details', 'error');
            });
        }
        
        setDigiLockerWindow(null);
        clearInterval(checkWindow);
      }
    }, 1000);

    return () => {
      clearInterval(checkWindow);
    };
  }, [digiLockerWindow, lastRequestId, verifyEAadhaar]);

  const handleDigiLockerKYC = async () => {
    try {
      const response = await createDigiLockerUrl().unwrap();
      if (response.data?.data?.url) {
        setLastRequestId(response.data.data.requestId);
        const newWindow = window.open(response.data.data.url, '_blank');
        setDigiLockerWindow(newWindow);
      }
    } catch (error) {
      showToast('Failed to initiate KYC process', 'error');
    }
  };

  return (
    <Container fluid className="product-table form-card">
      <style>
        {`
          .form-select {
            padding: 0 !important;
            height: auto !important;
          }
          .form-select option {
            padding: 4px 8px;
          }
        `}
      </style>
      <div className="header-with-btn mb-4">
        <h2 className="admin-section-title">Sharing Options</h2>
        <Button
          variant="primary"
          disabled={role === ROLES.admin}
          onClick={() => {
            setShowConfirmation(true);
          }}
          className="me-0"
        >
          Save
        </Button>
      </div>
      <Form.Group controlId="kindOfStand" className="custom-radio mb-3 row">
        <Col md={6}>
          <Form.Check
            value={RadioType.PUBLIC}
            id={RadioType.PUBLIC}
            disabled={role === ROLES.admin}
            type="radio"
            aria-label="radio 2"
            label="Public asset"
            className="ps-0"
            onChange={(e) => {
              handleRequest(false);
            }}
            checked={radioTypeAsset === RadioType.PUBLIC}
          />
          <p className="radio-info-text">
            Select this option if you want your experience to be visible to all
            users on the platform. Anyone can book if slots are available.
          </p>
        </Col>
        <Col style={{ 
          width: '40%', 
          backgroundColor: '#F9FAFB', 
          padding: '0.5rem 1rem 1rem 1rem',
          marginRight: '2rem'
        }}>
          <Row>
            <Col xs={12}>
              <Form.Check
                value={RadioType.REFERRAL}
                type="radio"
                id={RadioType.REFERRAL}
                aria-label="radio 1"
                label="Referral asset"
                className="ps-0"
                onChange={(e) => {
                  handleRequest(true);
                }}
                disabled={role === ROLES.admin}
                checked={radioTypeAsset === RadioType.REFERRAL}
              />
              <p className="radio-info-text" style={{ marginBottom: '16px' }}>
                Restrict bookings to selected users via email or shared link. You can choose to
                show this experience publicly, but users must request access and can book
                only after your approval.
              </p>
            </Col>

            {radioTypeAsset === RadioType.REFERRAL && (
              <Col xs={12} className="mt-2">
                <Form.Label style={{ 
                  fontSize: '20px', 
                  fontWeight: 'normal',
                  marginTop: '0px',
                  marginBottom: '8px',
                  color: 'black',
                  textTransform: 'none'
                }}>Access type  </Form.Label>
                <div className="d-flex align-items-center mb-3" style={{ paddingLeft: '0' }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    backgroundColor: '#e9ecef',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    marginRight: '15px',
                    flexShrink: 0
                  }}>
                    {accessType === 'email' ? (
                      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect width="32" height="32" rx="16" fill="#D9D9D9"/>
                        <mask id="mask0_67_783" maskUnits="userSpaceOnUse" x="6" y="6" width="20" height="20">
                          <rect x="6" y="6" width="20" height="20" fill="#D9D9D9"/>
                        </mask>
                        <g mask="url(#mask0_67_783)">
                          <path d="M11 24.3333C10.5417 24.3333 10.1493 24.1701 9.82296 23.8437C9.49657 23.5173 9.33337 23.1249 9.33337 22.6666V14.3333C9.33337 13.8749 9.49657 13.4826 9.82296 13.1562C10.1493 12.8298 10.5417 12.6666 11 12.6666H11.8334V10.9999C11.8334 9.84714 12.2396 8.8645 13.0521 8.052C13.8646 7.2395 14.8473 6.83325 16 6.83325C17.1528 6.83325 18.1355 7.2395 18.948 8.052C19.7605 8.8645 20.1667 9.84714 20.1667 10.9999V12.6666H21C21.4584 12.6666 21.8507 12.8298 22.1771 13.1562C22.5035 13.4826 22.6667 13.8749 22.6667 14.3333V22.6666C22.6667 23.1249 22.5035 23.5173 22.1771 23.8437C21.8507 24.1701 21.4584 24.3333 21 24.3333H11ZM11 22.6666H21V14.3333H11V22.6666ZM16 20.1666C16.4584 20.1666 16.8507 20.0034 17.1771 19.677C17.5035 19.3506 17.6667 18.9583 17.6667 18.4999C17.6667 18.0416 17.5035 17.6492 17.1771 17.3228C16.8507 16.9964 16.4584 16.8333 16 16.8333C15.5417 16.8333 15.1493 16.9964 14.823 17.3228C14.4966 17.6492 14.3334 18.0416 14.3334 18.4999C14.3334 18.9583 14.4966 19.3506 14.823 19.677C15.1493 20.0034 15.5417 20.1666 16 20.1666ZM13.5 12.6666H18.5V10.9999C18.5 10.3055 18.257 9.7152 17.7709 9.22909C17.2848 8.74297 16.6945 8.49992 16 8.49992C15.3056 8.49992 14.7153 8.74297 14.2292 9.22909C13.7431 9.7152 13.5 10.3055 13.5 10.9999V12.6666Z" fill="#1C1B1F"/>
                        </g>
                      </svg>
                    ) : (
                      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect width="32" height="32" rx="16" fill="#D9D9D9"/>
                        <mask id="mask0_67_855" maskUnits="userSpaceOnUse" x="6" y="6" width="20" height="20">
                          <rect x="6" y="6" width="20" height="20" fill="#D9D9D9"/>
                        </mask>
                        <g mask="url(#mask0_67_855)">
                          <path d="M16 23.5C14.9679 23.5 13.9957 23.3026 13.0833 22.9079C12.171 22.5131 11.3764 21.9772 10.6996 21.3004C10.0228 20.6236 9.48694 19.829 9.09208 18.9167C8.69736 18.0043 8.5 17.0321 8.5 16C8.5 14.9647 8.69736 13.9917 9.09208 13.0808C9.48694 12.1701 10.0228 11.3764 10.6996 10.6996C11.3764 10.0228 12.171 9.48694 13.0833 9.09208C13.9957 8.69736 14.9679 8.5 16 8.5C17.0353 8.5 18.0083 8.69736 18.9192 9.09208C19.8299 9.48694 20.6236 10.0228 21.3004 10.6996C21.9772 11.3764 22.5131 12.1701 22.9079 13.0808C23.3026 13.9917 23.5 14.9647 23.5 16C23.5 17.0321 23.3026 18.0043 22.9079 18.9167C22.5131 19.829 21.9772 20.6236 21.3004 21.3004C20.6236 21.9772 19.8299 22.5131 18.9192 22.9079C18.0083 23.3026 17.0353 23.5 16 23.5ZM16 22.6731C16.4893 22.0449 16.8926 21.4279 17.21 20.8221C17.5272 20.2164 17.7852 19.5385 17.984 18.7885H14.016C14.2362 19.5812 14.4995 20.2804 14.806 20.8862C15.1127 21.4919 15.5107 22.0876 16 22.6731ZM14.9392 22.5481C14.5503 22.0898 14.1953 21.5233 13.8742 20.8485C13.5532 20.1738 13.3142 19.4872 13.1571 18.7885H9.96146C10.4391 19.8248 11.1162 20.6747 11.9927 21.3381C12.8694 22.0016 13.8515 22.4049 14.9392 22.5481ZM17.0608 22.5481C18.1485 22.4049 19.1306 22.0016 20.0073 21.3381C20.8838 20.6747 21.5609 19.8248 22.0385 18.7885H18.8429C18.6325 19.4978 18.3667 20.1899 18.0456 20.8646C17.7247 21.5393 17.3964 22.1005 17.0608 22.5481ZM9.62188 17.9552H12.984C12.9209 17.6133 12.8763 17.2801 12.8502 16.9558C12.824 16.6317 12.8108 16.3131 12.8108 16C12.8108 15.6869 12.824 15.3683 12.8502 15.0442C12.8763 14.7199 12.9209 14.3867 12.984 14.0448H9.62188C9.53104 14.3333 9.46021 14.6476 9.40937 14.9879C9.35868 15.3282 9.33333 15.6656 9.33333 16C9.33333 16.3344 9.35868 16.6718 9.40937 17.0121C9.46021 17.3524 9.53104 17.6667 9.62188 17.9552ZM13.8173 17.9552H18.1827C18.2458 17.6133 18.2903 17.2855 18.3165 16.9719C18.3427 16.6584 18.3558 16.3344 18.3558 16C18.3558 15.6656 18.3427 15.3416 18.3165 15.0281C18.2903 14.7145 18.2458 14.3867 18.1827 14.0448H13.8173C13.7542 14.3867 13.7097 14.7145 13.6835 15.0281C13.6573 15.3416 13.6442 15.6656 13.6442 16C13.6442 16.3344 13.6573 16.6584 13.6835 16.9719C13.7097 17.2855 13.7542 17.6133 13.8173 17.9552ZM19.016 17.9552H22.3781C22.469 17.6667 22.5398 17.3524 22.5906 17.0121C22.6413 16.6718 22.6667 16.3344 22.6667 16C22.6667 15.6656 22.6413 15.3282 22.5906 14.9879C22.5398 14.6476 22.469 14.3333 22.3781 14.0448H19.016C19.0791 14.3867 19.1237 14.7199 19.1498 15.0442C19.176 15.3683 19.1892 15.6869 19.1892 16C19.1892 16.3131 19.176 16.6317 19.1498 16.9558C19.1237 17.2801 19.0791 17.6133 19.016 17.9552ZM18.8429 13.2115H22.0385C21.5502 12.1538 20.8811 11.304 20.0312 10.6619C19.1814 10.0198 18.1912 9.61111 17.0608 9.43583C17.4497 9.94764 17.7994 10.5328 18.1098 11.1915C18.4202 11.8502 18.6646 12.5235 18.8429 13.2115ZM14.016 13.2115H17.984C17.7638 12.4295 17.4924 11.7223 17.1698 11.0898C16.8472 10.4573 16.4572 9.86965 16 9.32688C15.5428 9.86965 15.1528 10.4573 14.8302 11.0898C14.5076 11.7223 14.2362 12.4295 14.016 13.2115ZM9.96146 13.2115H13.1571C13.3354 12.5235 13.5798 11.8502 13.8902 11.1915C14.2006 10.5328 14.5503 9.94764 14.9392 9.43583C13.7981 9.61111 12.8053 10.0224 11.9608 10.6698C11.1162 11.3173 10.4498 12.1645 9.96146 13.2115Z" fill="#1C1B1F"/>
                        </g>
                      </svg>
                    )}
                  </div>
                  <div className="flex-grow-1" style={{ paddingLeft: '0' }}>
                    <Form.Group className="mb-1">
                      <Form.Select
                        value={accessType}
                        onChange={(e) => {
                          const selectedAccessType = e.target.value;
                          setAccessType(selectedAccessType);
                          setIsAll(selectedAccessType === 'link');
                        }}
                        disabled={role === ROLES.admin}
                        style={{
                          width: '170px',
                          border: '1px solid #F9FAFB',
                          backgroundColor: '#F9FAFB',
                          padding: '0',
                          height: 'auto'
                        }}
                      >
                        <option value="email">Access via email</option>
                        <option value="link">Anyone with link</option>
                      </Form.Select>
                    </Form.Group>

                    <p className="radio-info-text mb-0" style={{ color: '#6c757d', paddingLeft: '0', marginBottom: '16px' }}>
                      {accessType === 'email'
                        ? 'Only users whose email IDs you have added can book the experience'
                        : 'Anyone on the internet with the link can book the experience'}
                    </p>
                  </div>
                </div>

                {accessType === 'email' && (
                  <div className="mb-3" style={{ 
                    marginTop: '0',
                    marginBottom: '16px'
                  }}>
                    <MultiEmailInput
                      required={true}
                      emails={emails}
                      setEmails={setEmails}
                    />
                  </div>
                )}

                {accessType === 'link' && (
                  <div style={{ 
                    marginTop: '32px',
                    marginBottom: '16px'
                  }}>
                    <CopyToClipboardButton
                      textToCopy={referralUrl || ''}
                      label="Share Link"
                    />
                  </div>
                )}

                <Form.Group style={{ marginTop: '25px', paddingTop: '0' }}>
                  <div className="d-flex align-items-center mb-2" style={{ marginTop: '0' }}>
                    <Button
                      variant={isPublic ? "primary" : "secondary"}
                      onClick={() => setIsPublic(!isPublic)}
                      className="me-2"
                      style={{
                        width: '50px',
                        height: '25px',
                        position: 'relative',
                        padding: '0',
                        border: 'none',
                        borderRadius: '12px',
                        transition: 'all 0.3s ease',
                        backgroundColor: isPublic ? '#0d6efd' : '#6c757d',
                        display: 'flex',
                        alignItems: 'center'
                      }}
                      disabled={role === ROLES.admin}
                    >
                      <div
                        style={{
                          position: 'absolute',
                          left: isPublic ? '27px' : '3px',
                          width: '19px',
                          height: '19px',
                          backgroundColor: 'white',
                          borderRadius: '50%',
                          transition: 'all 0.3s ease',
                        }}
                      />
                    </Button>
                    <Form.Label htmlFor="isPublic" className="mb-0" style={{ 
                      fontSize: '20px',
                      fontWeight: 'normal',
                      marginBottom: '0',
                      color: 'black'
                    }}>
                      Public
                    </Form.Label>
                  </div>
                  <p className="radio-info-text" style={{ marginTop: '5px', marginBottom: '0' }}>
                    By enabling this, your experience will be visible to all the users in
                    Magucho website. Anyone will be able to request access through the
                    site.
                  </p>
                  <KYCButton 
                    disabled={role === ROLES.admin}
                    className="mt-3"
                  />
                </Form.Group>

              </Col>
            )}
          </Row>
        </Col>
      </Form.Group>
      <ConfirmationModal
        title={'Referral request'}
        content={'Are you sure you want to proceed with this?'}
        open={showConfirmation}
        onClose={() => {
          setShowConfirmation(false);
        }}
        onYes={() => {
          handleSubmit();
          setShowConfirmation(false);
        }}
      />
    </Container>
  );
}

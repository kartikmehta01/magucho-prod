import { Button, Col, Container, Form, Nav, Row } from '@/React-Bootstrap';
import { useEffect, useState } from 'react';
import {
  useGetReferralAssetCodeMutation,
  useMakeReferralAssetMutation,
} from '@/service/referralApi';

import ConfirmationModal from '@/components/ConfirmationModal';
import CopyToClipboardButton from '@/components/CopyToClipboard';
import MultiEmailInput from '@/elements/MultiEmailInput';
import { ROLES } from '@/features/authentication/types';
import { ReferralAssetUrl } from '../../types';
import { showToast } from '@/toast';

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
  const [referralUrl, setReferralUrl] = useState<string>();
  const [changeToReferral, setChangeToReferral] = useState<boolean>(false);
  const [showConfirmation, setShowConfirmation] = useState<boolean>(false);
  const [prevContent, setPrevContent] = useState<boolean>(false);
  const [emails, setEmails] = useState<string[]>([]);
  const [radioTypeAsset, setRadioTypeAsset] = useState<string>();
  const [isPublic, setIsPublic] = useState<boolean>(true);
  const [isAll, setIsAll] = useState<boolean>(true);
  const [accessType, setAccessType] = useState<string>('email');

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

  return (
    <Container fluid className="product-table form-card">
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
        <Col md={6} style={{ backgroundColor: '#F9FAFB', padding: '1rem' }}>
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
              <p className="radio-info-text">
                Restrict bookings to selected users via email or shared link. You can choose to
                show this experience publicly, but users must request access and can book
                only after your approval.
              </p>
            </Col>

            {radioTypeAsset === RadioType.REFERRAL && (
              <Col xs={12} className="mt-3">
                <Form.Label style={{ fontSize: '1rem', fontWeight: 'bold', color: 'black', marginTop: '2rem', marginBottom: '1rem' }}>Access type</Form.Label>
                <div className="d-flex align-items-center mb-3">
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
                    <div style={{
                      width: '20px',
                      height: '24px',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}>
                      <div style={{
                        width: '12px',
                        height: '10px',
                        border: '2px solid #343a40',
                        borderBottom: 'none',
                        borderRadius: '6px 6px 0 0',
                        marginBottom: '-1px',
                        zIndex: 1,
                      }}></div>
                      <div style={{
                        width: '16px',
                        height: '12px',
                        backgroundColor: '#343a40',
                        borderRadius: '2px',
                        position: 'relative',
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'flex-end',
                      }}>
                        <div style={{
                          width: '3px',
                          height: '3px',
                          backgroundColor: '#e9ecef',
                          borderRadius: '50%',
                          marginBottom: '2px',
                        }}></div>
                      </div>
                    </div>
                  </div>
                  <div className="flex-grow-1">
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
                          border: '1px dashed #ced4da',
                        }}
                      >
                        <option value="email">Access via email</option>
                        <option value="link">Anyone with link</option>
                      </Form.Select>
                    </Form.Group>

                    <p className="radio-info-text mb-0" style={{ color: '#6c757d' }}>
                      {accessType === 'email'
                        ? 'Only users whose email IDs you have added can book the experience'
                        : 'Anyone on the internet with the link can book the experience'}
                    </p>
                  </div>
                </div>

                {accessType === 'email' && (
                  <div className="mb-3">
                    <MultiEmailInput
                      required={true}
                      emails={emails}
                      setEmails={setEmails}
                    />
                  </div>
                )}

                {accessType === 'link' && (
                  <div className="mb-3">
                    <CopyToClipboardButton
                      textToCopy={referralUrl || ''}
                      label="Share Link"
                    />
                  </div>
                )}

                <Form.Group className="mb-3" style={{ marginTop: '2rem' }}>
                  <div className="d-flex align-items-center mb-2">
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
                    <Form.Label htmlFor="isPublic" className="mb-0" style={{ fontSize: '14px' }}>
                      Public
                    </Form.Label>
                  </div>
                  <p className="radio-info-text">
                    By enabling this, your experience will be visible to all the users in
                    Magucho website. Anyone will be able to request access through the
                    site.
                  </p>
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

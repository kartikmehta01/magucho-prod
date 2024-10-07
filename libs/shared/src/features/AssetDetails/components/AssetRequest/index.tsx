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
    if (prevContent === changeToReferral && emails.length === 0) {
      return;
    }
    let url = ReferralAssetUrl[typeOfAsset];
    url = url.replace('{slug}', slug);
    if (changeToReferral === false) {
      makeReferralAsset({
        url,
        isRequestOnly: changeToReferral,
      });
      return;
    }
    makeReferralAsset({
      url,
      isRequestOnly: changeToReferral,
      whitelistedEmails: emails,
    });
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
      } else {
        setPrevContent(false);
        setChangeToReferral(false);
        setReferralUrl('');
        setRadioTypeAsset(RadioType.PUBLIC);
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
        <Col md={6}>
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
            Choose this option if you want to restrict access to your experience
            to a whitelisted/approved list of users. Others can request access
            from you, and upon approval, they will be added to the whitelist and
            able to book.
          </p>
          {referralUrl && radioTypeAsset === RadioType.REFERRAL && (
            <CopyToClipboardButton label="URL" textToCopy={referralUrl} />
          )}
          {radioTypeAsset === RadioType.REFERRAL && (
            <MultiEmailInput
              required={true}
              emails={emails}
              setEmails={setEmails}
            />
          )}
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

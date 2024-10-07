'use client';

import { Button, Modal } from '@/React-Bootstrap';
import { AssestTypes, AssetDetails } from '@/types';
import { useState } from 'react';
import DesktopBookingWrapper from '../BookingButton/DesktopBookingWrapper';

export default function MobileBookingWrapper({
  asset,
  typeOfAsset,
  isMobileView = false,
}: {
  asset: AssetDetails;
  typeOfAsset: AssestTypes;
  isMobileView?: boolean;
}) {
  const [show, setShow] = useState<boolean>(false);

  const handleClose = () => {
    setShow(false);
  };

  return (
    <>
      <Button
        variant="primary"
        className="w-100"
        type="button"
        onClick={() => {
          setShow(true);
        }}
      >
        Reserve Now
      </Button>

      {show && (
        <Modal show={show} onHide={handleClose} className="profile-menu">
          <Modal.Header closeButton>
            <Modal.Title>Reserve your spot</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <DesktopBookingWrapper
              asset={asset}
              typeOfAsset={typeOfAsset}
              isMobileView={isMobileView}
            />
          </Modal.Body>
        </Modal>
      )}
    </>
  );
}

'use client';

import { APPROVED, LOCATION } from '@/assets/images';
import {
  AssestTypes,
  AssetDetails,
  ModalName,
  ReferralRequestStatus,
} from '@/types';
import { useAppDispatch, useAppSelector } from '@/hooks';
import { useEffect, useState } from 'react';

import { BookAssetModalMsg } from '@/constants';
import Message from '@/Modals/Message';
import { Modal } from '@/React-Bootstrap';
import ReferralMessage from './ReferralMessage';
import StatusDependentButton from './StatusDependentButton';
import { setModalName } from '@/segments/modal.Slice';
import { useSearchParams } from 'next/navigation';

export interface BookingType {
  id: string;
  slug: string;
  isRequestOnly: boolean;
  requestStatus?: ReferralRequestStatus;
}

export interface CheckoutButtonProp {
  typeOfAsset: AssestTypes;
  asset: AssetDetails;
  isMobileView: boolean;
  setRefetchSlots?: () => void;
}

export default function CheckoutButton({
  typeOfAsset,
  asset,
  isMobileView,
  setRefetchSlots,
}: CheckoutButtonProp) {
  const dispatch = useAppDispatch();
  const { isLoggedIn } = useAppSelector((state) => state.loggedInUser);
  const { selectedServiceLocation } = useAppSelector(
    (state) => state.locationSlice,
  );
  const params = useSearchParams();
  const [refId, setRefId] = useState<string>('');
  const [show, setShow] = useState<boolean>(false);
  const [isRaised, setIsRaised] = useState<boolean>(false);
  const [verifiedWithId, setVerifiedWithId] = useState(false);
  const [removeAllInfo, setRemoveAllInfo] = useState(false);
  const [locationModal, setLocationModal] = useState(false);
  const [locModalSubText, setLocModalSubText] = useState<string>('');
  const [locModalTitle, setLocModalTitle] = useState<string>('');

  const handleRequest = () => {
    const avail = checkIfProductAvailable();
    if (!locationModal && !isLoggedIn && !avail) {
      dispatch && dispatch(setModalName(ModalName.SIGNIN_MODAL));
    } else if (
      (!asset.requestStatus && !avail) ||
      (asset.requestStatus === ReferralRequestStatus.REJECTED && !avail)
    ) {
      setShow(true);
    }
  };

  useEffect(() => {
    const ref = params?.get('ref');
    if (ref) {
      setRefId(ref);
    }
  }, [params]);

  useEffect(() => {
    if (isLoggedIn) {
      if (asset.isRequestOnly && refId) {
        setVerifiedWithId(true);
      }
    } else if (refId) {
      dispatch && dispatch(setModalName(ModalName.SIGNIN_MODAL));
    }
  }, [isLoggedIn, asset.isRequestOnly, refId]);

  useEffect(() => {
    if (removeAllInfo) {
      setShow(false);
      setRefId('');
      setVerifiedWithId(false);
      setRemoveAllInfo(false);
    }
  }, [removeAllInfo]);

  const checkIfLocationExists = () => {
    return (
      asset.serviceLocations &&
      asset.serviceLocations.find(
        (item) => item.slug === selectedServiceLocation,
      )
    );
  };

  const updateModalMessages = (subText: string, title: string) => {
    setLocModalSubText(subText);
    setLocModalTitle(title);
    setLocationModal(true);
  };

  const checkIfProductAvailable = () => {
    if (!selectedServiceLocation && typeOfAsset === AssestTypes.PRODUCT) {
      updateModalMessages(
        BookAssetModalMsg.LocationSubText.Not_Found,
        BookAssetModalMsg.LocationTitle.Not_Found,
      );
      return true;
    } else if (selectedServiceLocation && typeOfAsset === AssestTypes.PRODUCT) {
      const locationExists = checkIfLocationExists();
      if (!locationExists) {
        updateModalMessages(
          BookAssetModalMsg.LocationSubText.Not_Matched,
          BookAssetModalMsg.LocationTitle.Not_Matched,
        );
        return true;
      }
    }
    return false;
  };

  return (
    <>
      <StatusDependentButton
        typeOfAsset={typeOfAsset}
        asset={asset}
        isMobileView={isMobileView}
        handleRequest={handleRequest}
        setRefetchSlots={setRefetchSlots}
        checkIfProductAvailable={checkIfProductAvailable}
      />
      {(verifiedWithId || show) && (
        <ReferralMessage
          id={asset.id}
          slug={asset.slug}
          isRequestOnly={asset.isRequestOnly}
          requestStatus={asset.requestStatus}
          typeOfAsset={typeOfAsset}
          show={show}
          refId={refId}
          setIsRaised={setIsRaised}
          setRemoveAllInfo={setRemoveAllInfo}
        />
      )}
      {isRaised && (
        <Modal
          show={isRaised}
          onHide={() => {
            setIsRaised(false);
          }}
          centered
        >
          <Message
            subText={BookAssetModalMsg.Referral.subText}
            title={BookAssetModalMsg.Referral.title}
            ImgPath={APPROVED}
          />
        </Modal>
      )}
      {locationModal && (
        <Modal
          show={locationModal}
          onHide={() => {
            setLocationModal(false);
          }}
          centered
        >
          <Message
            subText={locModalSubText}
            title={locModalTitle}
            ImgPath={LOCATION}
          />
        </Modal>
      )}
    </>
  );
}

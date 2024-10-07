'use client';

import { Col, Row } from '@/React-Bootstrap';
import { DELETE, EDIT, VERIFIED } from '@/assets/images';

import { ActionType } from '@/types';
import CustomImage from 'elements/ImageWithPlaceholder';
import { ROLES } from '@/features/authentication/types';
import { companyAddress } from './index';

interface VendorInfoViewOnlyProps {
  role: ROLES;
  item: companyAddress;
  isDivider: boolean;
  show: boolean;
  setShow: (val: boolean) => void;
  setItem: (val: companyAddress, actionType?: ActionType) => void;
}

const VendorAddressViewOnly = ({
  role,
  item,
  setShow,
  show,
  isDivider = true,
  setItem,
}: VendorInfoViewOnlyProps) => {
  const handleEdit = (actionType: ActionType) => {
    setItem(item, actionType);
    setShow(!show);
  };

  return (
    <div>
      <div className="header-with-btn mb-3">
        <div className="mb-0">{item?.name}</div>
        {role !== ROLES.admin && !item?.isVerified ? (
          <div>
            <button
              className="btn alternate-btn"
              onClick={() => handleEdit(ActionType.UPDATE)}
            >
              <CustomImage src={EDIT ?? ''} height={20} width={20} alt="edit" />
            </button>
            <button
              className="btn alternate-btn"
              onClick={() => handleEdit(ActionType.DELETE)}
            >
              <CustomImage
                src={DELETE ?? ''}
                height={20}
                width={20}
                alt="edit"
              />
            </button>
          </div>
        ) : item?.isVerified ? (
          <button className="btn">
            <CustomImage src={VERIFIED} alt="Verified" width={23} height={23} />
          </button>
        ) : (
          <></>
        )}
      </div>
      <Row>
        <Col md={12}>
          <p>
            <span>Base Address</span> -{item?.streetAddress}
          </p>
        </Col>
        <Col md={3}>
          <p>
            <span>Country</span> - {item?.country}
          </p>
        </Col>
        <Col md={3}>
          <p>
            <span>State</span> - {item?.state}
          </p>
        </Col>
        <Col>
          <p>
            <span>City</span> - {item?.city}
          </p>
        </Col>
        <Col md={12}>
          <p>
            <span>Postal Code</span> - {item?.postalCode}
          </p>
        </Col>
      </Row>
      {isDivider && <div className="divider" />}
    </div>
  );
};

export default VendorAddressViewOnly;

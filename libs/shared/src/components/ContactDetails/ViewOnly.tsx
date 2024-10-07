'use client';

import { Col, Row } from '@/React-Bootstrap';
import { DELETE, EDIT } from '@/assets/images';

import { ActionType } from '@/types';
import { ContactDetailsItem } from './index';
import Icon from '../Icon';
import ImageWithPlaceholder from '@/elements/ImageWithPlaceholder';
import { ROLES } from '@/features/authentication/types';

interface VendorContactViewOnlyProps {
  role: ROLES;
  item: ContactDetailsItem;
  isDivider: boolean;
  show: boolean;
  setShow: (val: boolean) => void;
  setItem: (val: ContactDetailsItem, actionType: ActionType) => void;
}

const VendorContactViewOnly = ({
  role,
  item,
  setShow,
  show,
  isDivider = true,
  setItem,
}: VendorContactViewOnlyProps) => {
  const handleEdit = (actionType: ActionType) => {
    setItem(item, actionType);
    setShow(!show);
  };

  return (
    <div>
      <div className="header-with-btn mb-3">
        <div className="mb-0">{item?.name}</div>
        {item.isAdmin ? (
          <button className="btn">
            <Icon name="shilededPerson" height={25} width={25} />
          </button>
        ) : (
          role !== ROLES.admin && (
            <div>
              <button
                className="btn alternate-btn"
                onClick={() => handleEdit(ActionType.UPDATE)}
              >
                <ImageWithPlaceholder
                  src={EDIT ?? ''}
                  height={20}
                  width={20}
                  alt="edit"
                />
              </button>
              <button
                className="btn alternate-btn"
                onClick={() => handleEdit(ActionType.DELETE)}
              >
                <ImageWithPlaceholder
                  src={DELETE ?? ''}
                  height={20}
                  width={20}
                  alt="edit"
                />
              </button>
            </div>
          )
        )}
      </div>
      <Row>
        <Col md={12}>
          <p>
            <span>{item.isAdmin ? 'Name' : 'Contact Type'}</span> - {item?.name}
          </p>
        </Col>
      </Row>
      <Row>
        <Col md={5}>
          <p>
            <span>Email Address</span> -{item?.email}
          </p>
        </Col>
        <Col md={5}>
          <p>
            <span>Contact Number</span> -{' '}
            {item?.countryCode + ' ' + item?.contactNumber}
          </p>
        </Col>
      </Row>
      {isDivider && <div className="divider" />}
    </div>
  );
};

export default VendorContactViewOnly;

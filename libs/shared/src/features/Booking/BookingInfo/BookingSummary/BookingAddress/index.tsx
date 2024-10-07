import { Col, Row } from '@/React-Bootstrap';

import Addons from './Addons';
import { BookedAssetResp } from '../../../types';
import { PaymentMethod } from '../../UserBookingInfo/PaymentMethod';
import { formatAddress } from './functional';

interface BookingAddressProps {
  bookingItem: BookedAssetResp;
}
const BookingAddress = ({ bookingItem }: BookingAddressProps) => {
  const {
    billingAddress1,
    billingAddress2,
    billingCity,
    billingState,
    billingCountry,
    billingPostalCode,
    comment,
    billingFirstName,
    billingLastName,
    email,
    contactNumber,
    countryCode,
  } = bookingItem;
  return (
    <div className="booking-top">
      {/* <div className="booking-track">
        <div className="track-inner">
          <span className="track active">
            <span className="circle"></span>
            <span className="text">Received</span>
          </span>
          <span className="track">
            <span className="circle"></span>
            <span className="text">Dispatched</span>
          </span>
          <span className="track">
            <span className="circle"></span>
            <span className="text">On the Way</span>
          </span>
          <span className="track">
            <span className="circle"></span>
            <span className="text">Delivered</span>
          </span>
        </div>
      </div> */}
      <Row className="address">
        <Col md={4}>
          <h4 className="mb-2">Billing Information</h4>
          <p>{`${billingFirstName} ${billingLastName}`}</p>
          <p>{email}</p>
          <p>{`${countryCode} ${contactNumber}`}</p>
          <p>
            {formatAddress({
              billingAddress1,
              billingAddress2,
              billingCity,
              billingState,
              billingCountry,
              billingPostalCode,
            })}
          </p>
        </Col>
        <Col md={3}>
          <h4>Payment Methods</h4>
          <PaymentMethod paymentMethod={bookingItem?.paymentMethod as string} />
        </Col>
        <Col md={5}>
          <Addons
            comment={comment as string}
            isGift={bookingItem?.isGift ? true : false}
          />
        </Col>
      </Row>
    </div>
  );
};

export default BookingAddress;

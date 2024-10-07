import { BookedAssetResp } from '../../types';
import SummaryTab from '../BookingSummary/BookingTabs/SummaryTab';
import UserShippingAddress from './UserShippingAddress';
import { PaymentMethod } from './PaymentMethod';
import { Row, Col } from '@/React-Bootstrap';

const TopInfo = ({ bookingItem }: { bookingItem: BookedAssetResp }) => {
  return (
    <Row className="invoice-section top-full-section invoice-list-divider">
      <Col md={8}>
        <Row>
          <Col md={6}>
            <div className="inner-boxes max-w-auto">
              <h4 className="mt-3">Billing Information</h4>
              <UserShippingAddress
                address1={bookingItem.billingAddress1}
                address2={bookingItem.billingAddress2}
                lastName={bookingItem.billingLastName}
                city={bookingItem.billingCity}
                state={bookingItem.billingState}
                postalCode={bookingItem.billingPostalCode}
                country={bookingItem.billingCountry}
                firstName={bookingItem.billingFirstName}
              />
            </div>
          </Col>
          <Col md={6}>
            {' '}
            <div className="inner-boxes max-w-auto">
              <h4 className="mt-3">Payment Methods</h4>
              <PaymentMethod
                paymentMethod={bookingItem?.paymentMethod as string}
              />
            </div>
          </Col>
          <Col md={6}>
            <div className="inner-boxes max-w-auto">
              <h4 className='mob-top-margin'>Is Marked as Gift</h4>
              <p>{bookingItem?.isGift ? 'YES' : 'NO'}</p>
            </div>
          </Col>
          <Col md={6}>
            <div className="inner-boxes max-w-auto">
              <h4 className="mt-3">Comment</h4>
              <p>{bookingItem?.comment ?? '-'}</p>
            </div>
          </Col>
        </Row>
      </Col>
      <Col md={4}>
        <div className="inner-boxes max-w-auto">
          <h4 className="mt-3">Order Summary</h4>
          <SummaryTab bookingItem={bookingItem} />
        </div>
      </Col>
    </Row>
  );
};

export default TopInfo;

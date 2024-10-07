import { BookingTotal, BookingTotalType } from '@/features/Booking/types';
import { TofixedTheNumber, rateToPercentage } from 'lib/helper/functional';
import { formatPrice, getTotalPrice } from '@/features/Booking/constant/static';

import { AssestTypes } from '@/types';
import { PriceCount } from '../../BookingButton';

export default function PriceBreakDown({
  totalPrice,
  quantity,
  typeOfAsset,
  bookingPrice,
  finalPayment,
  totals,
  helpText = false,
}: {
  totalPrice?: PriceCount[];
  quantity: number;
  typeOfAsset: AssestTypes;
  bookingPrice?: number;
  finalPayment?: { name: string; price: number };
  totals?: BookingTotal[];
  helpText?: boolean;
}) {
  return (
    <>
      {/* {withHeading && totalPrice && totalPrice.length > 0 && (
        <>
          <div className="divider" />
          <div className="header-with-btn">
            <p className="price">Price Details</p>
          </div>
        </>
      )} */}
      <div className="rate-card">
        {totalPrice &&
          totalPrice.length > 0 &&
          // typeOfAsset === AssestTypes.PRODUCT &&
          totalPrice.map((item, index) => (
            <div className="list" key={index}>
              <span className="header-with-btn">
                <span>
                  {item.name
                    ? `${item.name} (${item.noOfPrice} x  ${formatPrice(
                        item.price,
                      )})`
                    : 'days'}
                  {' :'}
                </span>
                <span>₹{item.noOfPrice * item.price}</span>
              </span>
            </div>
          ))}
      </div>
      {totals &&
        totals?.map((item: BookingTotal, ind: number) => {
          if (item.type === BookingTotalType.SUB_TOTAL) {
            return (
              <span
                className="header-with-btn"
                key={item?.description + Math.random() + ind}
              >
                <span>{item?.description} : </span>
                <span>₹{TofixedTheNumber(item.amount as string)}</span>
              </span>
            );
          } else if (item.type === BookingTotalType.TAX) {
            return (
              <p
                className="header-with-btn"
                key={item?.description + Math.random() + ind}
              >
                <span>
                  {`${item?.description} 
                (${rateToPercentage(item.rate)} %)
                 `}
                  :
                </span>
                <span>₹{TofixedTheNumber(item.amount as string)}</span>
              </p>
            );
          }
          return;
        })}
      {typeOfAsset !== AssestTypes.PRODUCT && bookingPrice && quantity > 0 && (
        <>
          <div className="header-with-btn">
            <span>
              {bookingPrice} x {quantity} person
            </span>
            <span>₹{bookingPrice * quantity}</span>
          </div>

          <div className="divider" />
          <div className="header-with-btn">
            <p className="price">Total</p>
            <p className="price">{bookingPrice * quantity}</p>
          </div>
        </>
      )}
      {totalPrice && totalPrice.length > 0 && (
        <>
          {/* <div className="divider" />
          <div className="add-one-container">
            <div className="header-with-btn">
              <p className="price mb-0">Add On Services</p>
            </div>
            <div className="content-box">
              <div className="text-with-checkbox">
                <div className="text-container">
                  <span>Cleaning Service</span>
                  <span>₹500</span>
                </div>
                <div className="custom-checkbox rounded">
                    <Form.Check
                      type="checkbox"
                      // checked
                      id={'cleaningService'}
                      label={''}
                      // onChange={() => handleSetitemList(item.value)}
                    />
                </div>
              </div>
              <p className='info'>Lorem ipsum dolor sit amet consectetur.</p>
            </div>
            <div className="content-box">
              <div className="text-with-checkbox">
                <div className="text-container">
                  <span>Pick & Drop Service</span>
                  <span>₹1000</span>
                </div>
                <div className="custom-checkbox rounded">
                    <Form.Check
                      type="checkbox"
                      // checked
                      id={'pickDrop'}
                      label={''}
                      // onChange={() => handleSetitemList(item.value)}
                    />
                </div>
              </div>
              <p className='info'>Lorem ipsum dolor sit amet consectetur.</p>
            </div>
          </div> */}
          <div className="divider mb-3" />
          {/* <div className="header-with-btn total-price">
            <p className="price">
              {finalPayment ? finalPayment.name : 'Total'}
            </p>
            <p className="price">
              ₹{finalPayment ? finalPayment.price : getTotalPrice(totalPrice)}
            </p>
          </div> */}
          <div
            className="total-amount"
            style={{
              display: 'flex',
              justifyContent: 'space-between',
            }}
          >
            <span>Total</span>{' '}
            <span>
              {' '}
              ₹
              {finalPayment
                ? finalPayment.price
                : formatPrice(getTotalPrice(totalPrice))}
            </span>
          </div>
          {helpText && <div className="help-text">(Taxes applicable)</div>}
        </>
      )}
    </>
  );
}

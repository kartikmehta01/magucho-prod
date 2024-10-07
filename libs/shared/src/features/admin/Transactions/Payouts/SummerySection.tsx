// eslint-disable-next-line @nx/enforce-module-boundaries
import {
  TofixedTheNumber,
  calculateTotalOfPayouts,
  getTotalByKey,
} from 'lib/helper/functional';
import { TransactionViewItem, TransactionsType } from '../../types';

const SummerySection = ({
  payoutData,
  isViewOnly = false,
}: {
  payoutData: TransactionViewItem[];
  isViewOnly?: boolean;
}) => {
  return (
    <div className={`col-md-${isViewOnly ? 12 : 8}`}>
      <div className="summery-header mt-0">Summary</div>
      <div className="summery-table">
        <div className="summery-table-header">
          <div className="list">
            <span className="list-item">&nbsp;</span>
            <span className="list-item">Count</span>
            <span className="list-item">Total Sales</span>
            <span className="list-item">Net P.G Fee</span>
            <span className="list-item">Taxes</span>
            <span className="list-item">Gross</span>
          </div>
        </div>
        <div className="summery-table-header body">
          <div className="list">
            <span className="list-item">
              <strong>Bookings</strong>
            </span>
            <span className="list-item">
              {' '}
              {getTotalByKey({
                array: payoutData,
                key: 'totalCount',
                type: TransactionsType.BOOKINGS,
              })}
            </span>
            <span className="list-item">
              ₹{' '}
              {TofixedTheNumber(
                `${getTotalByKey({
                  array: payoutData,
                  key: 'totalAmount',
                  type: TransactionsType.BOOKINGS,
                })}`,
              )}
            </span>
            <span className="list-item">
              ₹{' '}
              {TofixedTheNumber(
                `${getTotalByKey({
                  array: payoutData,
                  key: 'totalNetPgFee',
                  type: TransactionsType.BOOKINGS,
                })}`,
              )}
            </span>
            <span className="list-item">
              ₹{' '}
              {TofixedTheNumber(
                `${getTotalByKey({
                  array: payoutData,
                  key: 'totalTaxAmount',
                  type: TransactionsType.BOOKINGS,
                })}`,
              )}
            </span>

            <span className="list-item">
              ₹{' '}
              {TofixedTheNumber(
                `${getTotalByKey({
                  array: payoutData,
                  key: 'grossTotal',
                  type: TransactionsType.BOOKINGS,
                })}`,
              )}
            </span>
          </div>
          <div className="list">
            <span className="list-item">
              <strong>Refunds</strong>
            </span>
            {/* returnLength */}
            <span className="list-item">
              {getTotalByKey({
                array: payoutData,
                key: 'totalCount',
                type: TransactionsType.REFUNDS,
              })}
            </span>
            <span className="list-item">
              ₹{' '}
              {TofixedTheNumber(
                `${getTotalByKey({
                  array: payoutData,
                  key: 'totalAmount',
                  type: TransactionsType.REFUNDS,
                })}`,
              )}
            </span>
            <span className="list-item">
              ₹{' '}
              {TofixedTheNumber(
                `${getTotalByKey({
                  array: payoutData,
                  key: 'totalNetPgFee',
                  type: TransactionsType.REFUNDS,
                })}`,
              )}
            </span>
            <span className="list-item">
              ₹{' '}
              {TofixedTheNumber(
                `${getTotalByKey({
                  array: payoutData,
                  key: 'totalTaxAmount',
                  type: TransactionsType.REFUNDS,
                })}`,
              )}
            </span>

            <span className="list-item">
              ₹{' '}
              {TofixedTheNumber(
                `${getTotalByKey({
                  array: payoutData,
                  key: 'grossTotal',
                  type: TransactionsType.REFUNDS,
                })}`,
              )}
            </span>
          </div>

          <div className="list-total">
            <span className="list-item">Total</span>
            <span className="list-item">
              ₹{' '}
              {calculateTotalOfPayouts(payoutData, 'grossTotal', 'grossTotal')}
            </span>
          </div>
        </div>
      </div>
      <div className="note-box-summary">
        <p className="mb-2">
          <strong>Note:-</strong>
        </p>
        <p>
          <strong>Total Sales -</strong> Total amount paid by customer.
        </p>
        <p>
          <strong>Taxes -</strong>Tax collected on the Base Price of the
          Booking.
        </p>
        <p>
          <strong>Net P.G Fee -</strong> Net payment gateway charge plus taxes.
        </p>
        <p>
          <strong>Gross -</strong> Total sales - Net P.G Fee - Taxes.
        </p>
      </div>
    </div>
  );
};

export default SummerySection;

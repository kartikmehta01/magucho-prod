import {
  CalculateNetAmount,
  CalculateTDS,
  calculateTotalOfPayouts,
  getTotalByKey,
} from 'lib/helper/functional';
import { PayoutSummaryProps, TransactionsType } from '@/features/admin/types';

import DetailsTransactionsTable from './DetailsTransactionsTable';

const SummerySectionPayout = ({
  transactionData,
  additionalData,
  isFromCreate = false,
  tds,
  netPay,
}: PayoutSummaryProps) => {
  return (
    <div className={`col-md-8`}>
      <div className="summery-header mt-0">Summary</div>
      <div className="summery-table">
        <div className="summery-table-header">
          <div className="list">
            <span className="list-item">&nbsp;</span>
            <span className="list-item">Count</span>
            <span className="list-item">Sub Total</span>
            <span className="list-item">Tax Collected</span>
            <span className="list-item">Deductions</span>
            <span className="list-item">Vendor Due</span>
          </div>
        </div>
        <div className="summery-table-header body">
          <div className="list">
            <span className="list-item">
              <strong>Bookings</strong>
            </span>
            {!isFromCreate ? (
              <span className="list-item">
                {' '}
                {getTotalByKey({
                  array: additionalData,
                  key: 'totalCount',
                  type: TransactionsType.BOOKINGS,
                })}
              </span>
            ) : (
              <span className="list-item">
                {' '}
                {getTotalByKey({
                  array: additionalData,
                  key: 'total',
                  type: TransactionsType.BOOKINGS,
                  returnLength: true,
                })}
              </span>
            )}
            <span className="list-item">
              {getTotalByKey({
                array: additionalData,
                key: 'subTotal',
                type: TransactionsType.BOOKINGS,
              })}
            </span>
            {!isFromCreate ? (
              <span className="list-item">
                {' '}
                {getTotalByKey({
                  array: additionalData,
                  key: 'totalTaxAmount',
                  type: TransactionsType.BOOKINGS,
                })}
              </span>
            ) : (
              <span className="list-item">
                {' '}
                {getTotalByKey({
                  array: additionalData,
                  key: 'vendorTaxCollection',
                  type: TransactionsType.BOOKINGS,
                })}
              </span>
            )}
            <span className="list-item">
              {' '}
              {getTotalByKey({
                array: additionalData,
                key: 'deductionsBeforeTds',
                type: TransactionsType.BOOKINGS,
              })}
            </span>
            <span className="list-item">
              {' '}
              {getTotalByKey({
                array: additionalData,
                key: 'dueAmount',
                type: TransactionsType.BOOKINGS,
              })}
            </span>{' '}
          </div>
          <div className="list">
            <span className="list-item">
              <strong>Refunds</strong>
            </span>
            {!isFromCreate ? (
              <span className="list-item">
                {' '}
                {getTotalByKey({
                  array: additionalData,
                  key: 'totalCount',
                  type: TransactionsType.REFUNDS,
                })}
              </span>
            ) : (
              <span className="list-item">
                {' '}
                {getTotalByKey({
                  array: additionalData,
                  key: 'total',
                  type: TransactionsType.REFUNDS,
                  returnLength: true,
                })}
              </span>
            )}
            <span className="list-item">
              {getTotalByKey({
                array: additionalData,
                key: 'subTotal',
                type: TransactionsType.REFUNDS,
              })}
            </span>
            {!isFromCreate ? (
              <span className="list-item">
                {' '}
                {getTotalByKey({
                  array: additionalData,
                  key: 'totalTaxAmount',
                  type: TransactionsType.REFUNDS,
                })}
              </span>
            ) : (
              <span className="list-item">
                {' '}
                {getTotalByKey({
                  array: additionalData,
                  key: 'vendorTaxCollection',
                  type: TransactionsType.REFUNDS,
                })}
              </span>
            )}
            <span className="list-item">
              {' '}
              {getTotalByKey({
                array: additionalData,
                key: 'deductionsBeforeTds',
                type: TransactionsType.REFUNDS,
              })}
            </span>
            <span className="list-item">
              {' '}
              {getTotalByKey({
                array: additionalData,
                key: 'dueAmount',
                type: TransactionsType.REFUNDS,
              })}
            </span>{' '}
          </div>
          <div className="list border-bottom-none">
            <span className="list-item">
              <strong>Totals</strong>
            </span>
            {isFromCreate ? (
              <span className="list-item">
                <strong>
                  {additionalData?.length ?? transactionData?.length}{' '}
                </strong>
              </span>
            ) : (
              <span className="list-item">
                <strong>
                  {' '}
                  {calculateTotalOfPayouts(
                    additionalData,
                    'totalCount',
                    'totalCount',
                  )}
                </strong>
              </span>
            )}
            <span className="list-item">
              {' '}
              <strong>
                {calculateTotalOfPayouts(
                  additionalData,
                  'subTotal',
                  'subTotal',
                )}
              </strong>
            </span>
            <span className="list-item">
              {' '}
              <strong>
                {calculateTotalOfPayouts(
                  additionalData,
                  isFromCreate ? 'vendorTaxCollection' : 'totalTaxAmount',
                  isFromCreate ? 'vendorTaxCollection' : 'totalTaxAmount',
                )}
              </strong>
            </span>
            <span className="list-item">
              {' '}
              <strong>
                {calculateTotalOfPayouts(
                  additionalData,
                  'deductionsBeforeTds',
                  'deductionsBeforeTds',
                )}
              </strong>
            </span>
            <span className="list-item">
              {' '}
              <strong>
                {calculateTotalOfPayouts(
                  additionalData,
                  'dueAmount',
                  'dueAmount',
                )}
              </strong>
            </span>{' '}
          </div>
          {isFromCreate ? (
            <>
              <div className="list-total">
                <span className="list-item">TDS</span>
                <span className="list-item">
                  ₹
                  {CalculateTDS(
                    calculateTotalOfPayouts(
                      transactionData,
                      'dueAmount',
                      'dueAmount',
                    ),
                  )}
                </span>
              </div>
              <div className="list-total">
                <span className="list-item">Net Payout</span>
                <span className="list-item">
                  ₹{' '}
                  {CalculateNetAmount(
                    calculateTotalOfPayouts(
                      transactionData,
                      'dueAmount',
                      'dueAmount',
                    ),
                    CalculateTDS(
                      calculateTotalOfPayouts(
                        transactionData,
                        'dueAmount',
                        'dueAmount',
                      ),
                    ),
                  )}
                </span>
              </div>
            </>
          ) : (
            <>
              <div className="list-total">
                <span className="list-item">TDS</span>
                <span className="list-item">₹ {tds ?? '-'}</span>
              </div>
              <div className="list-total">
                <span className="list-item">Net Payout</span>
                <span className="list-item">₹ {netPay ?? '-'} </span>
              </div>
            </>
          )}
        </div>
      </div>
      <div className="note-box-summary">
        <h3>
          <strong>Note:-</strong>
        </h3>
        <p>
          <strong>Sub Total -</strong> Base Price of the Booking.
        </p>
        <p>
          <strong>Tax Collected -</strong> Tax collected on the Base Price of
          the Booking (In case the Vendor is GST registered).
        </p>
        <p>
          <strong>Deductions -</strong> This includes Commision charged by the
          platform on Base Price of the Booking, tax on Commision, Payment
          Gateway Fee (excluding taxes) and TCS- 0.5% charged on Base Price of the
          Booking (In case the Vendor is GST Registered).
        </p>
        <p>
          <strong>Vendor Due -</strong> Sub Total + Tax Collected - Deductions
        </p>
        <p>
          <strong>TDS -</strong> 0.1% of Total Vendor Due (If Total Vendor Due is
          greater than 0 otherwise, 0).
        </p>
        <p>
          <strong>Net Payout -</strong> Total Vendor Due - TDS.
        </p>
      </div>
      {!isFromCreate && (
        <>
          <div className="summery-header with-btn">
            <span>Transactions</span>
            {/* <button className="btn btn-outline-primary btn-sm">Export</button> */}
          </div>

          <DetailsTransactionsTable transactions={transactionData} />
        </>
      )}
    </div>
  );
};

export default SummerySectionPayout;

import Link from 'next/link';
import { Button } from 'react-bootstrap';
import { ActionStateContext } from '../Table/ActionContext';
import { BankDetailsTableHeader } from '@/features/BankingDetails/components/BankLists/Column';
import { BANK_DETAILS_DUMMY } from 'constants/dummyData';
import Input from '@/elements/Input';
import Select from '@/elements/Select';
import { Table } from '../Table';

const AdminViewDashboard = () => {
  return (
    <div>
      <div className="admin-payout-container">
        <div className="header-container">
          <h1 className="page-header">Admin Transactions</h1>
        </div>
        <div className="form-card">
          <div className="row">
            <div className="col-md-4">
              <Select
                name="vendor"
                label="Select Vendor"
                required
                options={[]}
              />
            </div>
            <div className="col-md-4">
              <Input
                type="text"
                label="Select Bank"
                name="bank"
                placeholder="Select Bank"
                required
              />
            </div>
            <div className="col-md-4">
              <Input
                type="text"
                label="Total Payable Amount"
                name="amount"
                required
              />
            </div>
          </div>
          <Table columns={BankDetailsTableHeader} rows={BANK_DETAILS_DUMMY} />
          <div className="header-with-btn mt-4">
            <div>&nbsp;</div>
            <Button variant="primary" className="btn-sm me-0">
              Create
            </Button>
          </div>
        </div>
      </div>
      <div className="vendor-payout-container">
        <div className="header-container">
          <h1 className="page-header">Payout</h1>
          <div className="amount">
            <strong>₹ 2,655.00</strong> INR{' '}
            <span className="badge badge-green">Paid</span>
          </div>
        </div>
        <div className="summery-container">
          <div className="row">
            <div className="col-md-8">
              <div className="summery-header mt-0">Summery</div>
              <div className="summery-table">
                <div className="summery-table-header">
                  <div className="list">
                    <span className="list-item">&nbsp;</span>
                    <span className="list-item">Count</span>
                    <span className="list-item">Gross</span>
                    <span className="list-item">Fee</span>
                    <span className="list-item">Total</span>
                  </div>
                </div>
                <div className="summery-table-header body">
                  <div className="list">
                    <span className="list-item">
                      <strong>Charges</strong>
                    </span>
                    <span className="list-item">2</span>
                    <span className="list-item">₹ 2,655.00</span>
                    <span className="list-item">(₹ 62.66)</span>
                    <span className="list-item">₹ 2,592.34</span>
                  </div>
                  <div className="list">
                    <span className="list-item">
                      <strong>Refunds</strong>
                    </span>
                    <span className="list-item">1</span>
                    <span className="list-item">(₹ 855.00)</span>
                    <span className="list-item">₹ 0.00</span>
                    <span className="list-item">(₹ 855.00)</span>
                  </div>
                  <div className="list">
                    <span className="list-item">
                      <strong>Adjustment</strong>
                    </span>
                    <span className="list-item">0</span>
                    <span className="list-item">₹ 0.00</span>
                    <span className="list-item">₹ 0.00</span>
                    <span className="list-item">₹ 0.00</span>
                  </div>
                  <div className="list-total">
                    <span className="list-item">Payouts</span>
                    <span className="list-item">₹ 1,707.34</span>
                  </div>
                </div>
              </div>
              <div className="summery-header">Timeline</div>
              <div className="timeline-container">
                <div className="list">
                  <span>
                    <strong>
                      Payout expected to have arrived in account ending 4387
                    </strong>
                  </span>
                  <span>20 Feb 2024</span>
                </div>
                <div className="list">
                  <span>
                    <strong>Payout in transit</strong>
                  </span>
                  <span>20 Feb-20 Feb 2024</span>
                </div>
                <div className="list">
                  <span>
                    <strong>Payout initiated automatically</strong>
                  </span>
                  <Link href={'/'} title="go to date">
                    20 Feb, 05:36
                  </Link>
                </div>
              </div>
              <div className="summery-header with-btn">
                <span>Transactions</span>
                <button className="btn btn-outline-primary btn-sm">
                  Export
                </button>
              </div>
              <div className="summery-table transaction-table">
                <div className="summery-table-header">
                  <div className="list">
                    <span className="list-item">Type</span>
                    <span className="list-item">Gross</span>
                    <span className="list-item">Fee</span>
                    <span className="list-item">Total</span>
                    <span className="list-item">Description</span>
                    <span className="list-item">Date</span>
                  </div>
                </div>
                <div className="summery-table-header body">
                  <div className="list">
                    <span className="list-item">
                      <strong>Refund</strong>
                    </span>
                    <span className="list-item">(₹ 62.66)</span>
                    <span className="list-item">₹ 0.00</span>
                    <span className="list-item">(₹ 885.66)</span>
                    <span className="list-item">
                      REFUND FOR CHARGE - Neetu Singh
                    </span>
                    <span className="list-item">19 Feb</span>
                  </div>
                  <div className="list">
                    <span className="list-item">
                      <strong>Charge</strong>
                    </span>
                    <span className="list-item">(₹ 62.66)</span>
                    <span className="list-item">₹ 0.00</span>
                    <span className="list-item">(₹ 885.66)</span>
                    <span className="list-item">Neetu Singh</span>
                    <span className="list-item">13 Feb</span>
                  </div>
                  <div className="btn-container">
                    <button className="btn btn-outline-primary btn-sm">
                      Load more
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="summery-header mt-0">Account details</div>
              <div className="data-group">
                <div className="title">Stripe payout ID</div>
                <div className="des outline">po_10lghshYadfsDayasaLY</div>
              </div>
              <div className="data-group">
                <div className="title">Date paid</div>
                <div className="des outline">20 Feb</div>
              </div>
              <div className="data-group">
                <div className="title">Date paid</div>
                <div className="des outline">20 Feb</div>
              </div>
              <div className="data-group mb-0">
                <div className="title">Date paid</div>
                <div className="des outline">20 Feb</div>
              </div>
              <div className="summery-header with-btn">
                <span>Details</span>
                <button className="btn btn-outline-primary btn-sm">
                  View receipts
                </button>
              </div>
              <div className="data-group">
                <div className="title">Stripe payout ID</div>
                <div className="des outline">po_10lghshYadfsDayasaLY</div>
              </div>
              <div className="data-group">
                <div className="title">Date paid</div>
                <div className="des outline">20 Feb</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminViewDashboard;

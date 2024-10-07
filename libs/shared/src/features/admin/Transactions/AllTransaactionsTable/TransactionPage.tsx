import { DownloadReportBody, TransactionViewItem } from '../../types';
import {
  GetUiFormatedDateAsset,
  getCurrentDate,
  getNewDate,
  subtractTimeFromToday,
} from 'lib/helper/functional';
import { useCallback, useState } from 'react';

import AllTransactionsTable from '.';
import { Button } from '@/React-Bootstrap';
import { ROLES } from '@/features/authentication/types';
import SingleDatePicker from '@/elements/DatePicker';
import SummerySection from '../Payouts/SummerySection';
import { getAppCookie } from 'lib/helper/session.helper';
import { useDownloadReportMutation } from '@/service/adminApiServices/transactionsManagement';
import useResponse from 'hooks/useResponse';

const TransactionPage = ({ role }: { role: ROLES }) => {
  const [summeryData, setSummeryData] = useState<TransactionViewItem[]>();
  const [startDate, setStartDate] = useState<string | null>(
    subtractTimeFromToday(1),
  );
  const [endDate, setEndDate] = useState<string | null>(getCurrentDate());
  const [downloadReport, response] = useDownloadReportMutation();
  const handleDownloadReport = useCallback(() => {
    const companyId = getAppCookie('authOptions:companyId');
    const body = {
      ...(companyId && role === ROLES.vendor && { companyId }),
      startDate: GetUiFormatedDateAsset(startDate),
      endDate: GetUiFormatedDateAsset(endDate),
    };
    downloadReport(body as DownloadReportBody);
  }, [startDate, endDate]);

  const { isLoading } = useResponse({
    response,
    ShowErrorToast: true,
  });

  return (
    <div className="form-card vendor-payout-container">
      <div className="d-range-filter-container">
        <div className="d-range-filter-item">
          <SingleDatePicker
            color="black"
            label="Filter With Start Date"
            allowExternalOnChange={true}
            name={'startDate'}
            className="custom-style"
            placeholderText="MM-DD-YYYY"
            required={false}
            selected={startDate ? getNewDate(startDate) : null}
            onChange={(e: any) => {
              setStartDate(e);
            }}
            maxDate={
              endDate ? getNewDate(endDate) : getNewDate(getCurrentDate())
            }
          />
        </div>
        <div className="d-range-filter-item">
          <SingleDatePicker
            color="black"
            label="Filter With End Date"
            name={'endDate'}
            allowExternalOnChange={true}
            className="custom-style"
            placeholderText="MM-DD-YYYY"
            required={false}
            selected={endDate ? getNewDate(endDate) : null}
            onChange={(e: any) => {
              setEndDate(e);
            }}
            minDate={startDate ? getNewDate(startDate) : undefined}
            maxDate={getNewDate(getCurrentDate())}
          />
        </div>
        <Button
          disabled={isLoading || !startDate || !endDate}
          className="modal-btn"
          onClick={handleDownloadReport}
        >
          {isLoading ? 'Downloading...' : 'Download Report'}
        </Button>
      </div>
      {summeryData && (
        <div className="summery-container">
          <SummerySection payoutData={summeryData} isViewOnly={true} />
        </div>
      )}
      <AllTransactionsTable
        setSummeryData={setSummeryData}
        role={role}
        startDate={GetUiFormatedDateAsset(startDate)}
        endDate={GetUiFormatedDateAsset(endDate)}
      />
    </div>
  );
};

export default TransactionPage;

import { BankListingItem } from '@/features/BankingDetails/types';
import ConfirmPayoutModal from './ConfirmPaymentModal';
import { Form } from '@/React-Bootstrap';
import { PayoutContextProvider } from './PayoutTable/PayoutContextProvider';
import PayoutFilters from './PayoutFilters';
import SummaryButton from './PayoutTable/SummaryButton';
import { TransactionViewItem } from '../../types';
import { useState } from 'react';

const Payouts = () => {
  const [showSummary, setShowSummary] = useState<boolean>(false);
  const [data, setData] = useState<TransactionViewItem[]>();
  const [companyId, setCompanyId] = useState<string>();
  const [bankData, setBankData] = useState<BankListingItem>();
  const [refetch, setRefetch] = useState<boolean>(false);

  return (
    <PayoutContextProvider>
      <Form className="form-card">
        {data && data?.length > 10 && (
          <SummaryButton
            showSummary={showSummary}
            setShowSummary={setShowSummary}
          />
        )}
        <PayoutFilters
          setBankData={setBankData}
          setCompanyId={setCompanyId}
          setData={setData}
          refetch={refetch}
          setRefetch={setRefetch}
        />
        <SummaryButton
          showSummary={showSummary}
          setShowSummary={setShowSummary}
        />
        {companyId && data && bankData && (
          <ConfirmPayoutModal
            setRefetch={setRefetch}
            showSummary={showSummary}
            companyId={companyId}
            data={data}
            bankData={bankData}
            setShowSummary={setShowSummary}
          />
        )}
      </Form>
    </PayoutContextProvider>
  );
};

export default Payouts;

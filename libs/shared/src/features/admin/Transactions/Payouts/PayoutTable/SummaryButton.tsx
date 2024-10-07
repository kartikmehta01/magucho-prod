import React, { useContext, useEffect, useState } from 'react';

import { Button } from 'react-bootstrap';
import { PayoutContext } from './PayoutContextProvider';

const SummaryButton = ({
  setShowSummary,
  showSummary,
}: {
  setShowSummary: React.Dispatch<React.SetStateAction<boolean>>;
  showSummary: boolean;
}) => {
  const context = useContext(PayoutContext);
  const [data, setData] = useState<any>([]);
  useEffect(() => {
    if (context && context.allRows) {
      setData(context.allRows);
    }
    if (context?.allRows.length === 0) {
      setShowSummary(false);
    }
  }, [context, context?.allRows]);
  return (
    <div className="header-with-btn mt-4">
      <div>&nbsp;</div>
      <Button
        disabled={data.length === 0}
        variant="primary"
        onClick={() => setShowSummary(!showSummary)}
        className="btn-sm me-0"
      >
        {showSummary ? 'Hide Summary' : 'Show Summary'}
      </Button>
    </div>
  );
};

export default SummaryButton;

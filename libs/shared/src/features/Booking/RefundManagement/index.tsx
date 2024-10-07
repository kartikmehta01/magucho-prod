'use client';

import 'assets/style/vendor-styles';

import BookingRefundTable from '../BookingRefund/BookingRefundTable';
import { ROLES } from '@/features/authentication/types';
import RefundRequestTable from '../BookingRefund/RefundRequestTable';
import TabberWithTitles from '@/components/TabberWithTitles';
import { VENDOR_ENDPOINTS } from '@/constants';

enum ERefundManagment {
  ALL_REFUNDS = 'all_refunds',
  REFUNDS_REQUESTS = 'refund_requests',
}

export default function RefundManagment({ role }: { role: ROLES }) {
  const tabs = [
    {
      label: 'All Refunds',
      id: ERefundManagment.ALL_REFUNDS,
      render: (): React.ReactNode => {
        return <BookingRefundTable role={role} />;
      },
    },
    {
      label: 'Issue & Disputes',
      id: ERefundManagment.REFUNDS_REQUESTS,
      render: (): React.ReactNode => {
        return <RefundRequestTable role={role} />;
      },
    },
  ];

  return (
    <TabberWithTitles
      title="Refunds and Requests"
      id="refunds"
      defaultActiveKey={ERefundManagment.ALL_REFUNDS}
      baseLink={VENDOR_ENDPOINTS.REFUND_REQUESTS}
      tabs={tabs}
    />
  );
}

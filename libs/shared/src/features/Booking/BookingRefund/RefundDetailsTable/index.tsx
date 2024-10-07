import { Table } from '@/components/Table';
import { RefundDetailsHistoryTableHeaders } from './Column';
import { RefundRequestHistory } from '../../types';

const RefundHistoryTable = ({
  history,
}: {
  history?: RefundRequestHistory[];
}) => {
  return (
    <>
      <h4>Refund History</h4>
      <Table columns={RefundDetailsHistoryTableHeaders} rows={history ?? []} />
    </>
  );
};

export default RefundHistoryTable;

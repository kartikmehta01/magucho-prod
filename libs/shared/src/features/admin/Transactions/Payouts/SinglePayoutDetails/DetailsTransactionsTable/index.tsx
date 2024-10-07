import { Table } from '@/components/Table';
import { TransactionDetailsTableHeaders } from './Column';
import { TransactionViewItem } from '@/features/admin/types';

const DetailsTransactionsTable = ({
  transactions,
}: {
  transactions: TransactionViewItem[];
}) => {
  return (
    <div className="summery-table transaction-table">
      <Table
        columns={TransactionDetailsTableHeaders}
        rows={transactions ?? []}
      />
    </div>
  );
};

export default DetailsTransactionsTable;

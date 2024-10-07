import { Table } from '@/components/Table';
import { ITransactionDue } from '@/features/admin/types';
import { TransactionDueHeaders } from './Column';

const DueTable = ({
  rows,
  label,
  total,
}: {
  rows: ITransactionDue[];
  label?: string;
  total?: number;
}) => {
  const calculateAmount = (Duearray: ITransactionDue[]) => {
    return Duearray.reduce((acc, item) => {
      return (acc += item?.amount);
    }, 0)?.toFixed(2);
  };
  return (
    <>
      {label && (
        <div className="d-flex justify-content-between">
          {label}
          <p className="mr-2">Total: ₹{total ?? calculateAmount(rows)}</p>
        </div>
      )}
      {rows?.length ? (
        <Table columns={TransactionDueHeaders} rows={rows} />
      ) : null}
      <div className="divider mt-2" />
    </>
  );
};

export default DueTable;

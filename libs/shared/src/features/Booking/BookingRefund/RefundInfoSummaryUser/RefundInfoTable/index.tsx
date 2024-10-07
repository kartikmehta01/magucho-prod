import { Table } from '@/components/Table';
import { RefundInfoTableHeaders } from './Column';
import { IRefundResp } from '@/features/Booking/types';
interface IRefundInfoTableProps {
  rows?: IRefundResp[];
  isLoading?: boolean;
}
const RefundInfoTable = ({ rows, isLoading }: IRefundInfoTableProps) => {
  return (
    <Table
      isLoading={isLoading}
      columns={RefundInfoTableHeaders}
      rows={rows ?? []}
    />
  );
};

export default RefundInfoTable;

import { Table } from '@/components/Table';
import { StatusHistoryHeaders } from './Column';
import { StatusHistory } from '@/features/experience/types';

const StatusHistoryTable = ({ data }: { data: StatusHistory[] }) => {
  return (
    <Table
      tableHeader={'History'}
      scrollable={true}
      columns={StatusHistoryHeaders()}
      rows={data}
    />
  );
};

export default StatusHistoryTable;

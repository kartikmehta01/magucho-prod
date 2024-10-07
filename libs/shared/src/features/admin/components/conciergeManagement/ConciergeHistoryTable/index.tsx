import { Table } from '@/components/Table';
import { ConciergeHistoryTableHeaders } from './Column';
import { ConciergeHistoryItem } from '@/features/admin/types';

const ConciergeHistoryTable = ({ rows }: { rows: ConciergeHistoryItem[] }) => {
  return (
    <div className="form-group">
      <div className="modal-title h4 mb-2">History</div>
      <Table rows={rows ?? []} columns={ConciergeHistoryTableHeaders} />
    </div>
  );
};

export default ConciergeHistoryTable;

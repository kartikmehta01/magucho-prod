import { BookedAssetPriceOption } from '../../../types';
import { Table } from '@/components/Table';
import { OptionsTableHeaders } from './Column';
const OptionsTab = ({
  options,
  total,
}: {
  total: number;
  options: BookedAssetPriceOption[];
}) => {
  return (
    <div className="w-100 mb-2">
      {options ? <Table columns={OptionsTableHeaders} rows={options} /> : <></>}
    </div>
  );
};

export default OptionsTab;

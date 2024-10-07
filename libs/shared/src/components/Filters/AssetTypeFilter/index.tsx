import { AssetTypesFilters } from '@/constants';
import Select from '@/elements/Select';

type AssetTypeFilter = {
  setFilter: (value: string) => void;
};

export default function AssetTypeFilter({ setFilter }: AssetTypeFilter) {
  return (
    <>
      <span className="title-text">Filter By</span>
      <Select
        name="select"
        disabledOption="NOT_THERE"
        onChange={(e: string) => setFilter(e)}
        options={AssetTypesFilters}
        required={false}
      />
    </>
  );
}

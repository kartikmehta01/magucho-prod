import { AllSortFilters } from '../../../../constants/static';
import { AssetSort } from '@/types';
import Select from '@/elements/Select';
import { useFilter } from '../../../../context/FilterHook';

export default function DesktopViewSortFilter() {
  const { sortFilter, updateSort, clearSort } = useFilter();

  return (
    <>
      <span className="title-text">Sort by</span>
      <Select
        name="select"
        onChange={(e: string) => {
          if (e !== 'Featured') {
            updateSort(e as AssetSort);
          }
        }}
        disabledOption="NotAvailable"
        options={AllSortFilters}
        value={sortFilter}
        required={false}
      />
    </>
  );
}

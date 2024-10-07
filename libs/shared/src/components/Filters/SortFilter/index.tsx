import { useFilter } from '../../../context/FilterHook';
import { AssestTypes, AssetSort } from '@/types';
import MobileViewSortFilter from './MobileViewSortFilter';
import DesktopViewSortFilter from './DesktopViewSortFilter';

type SortFilterPropType = {
  showMobileSortFilter?: boolean;
  desktopType: boolean;
  setShowMobileSortFilter?: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function SortFilter({
  showMobileSortFilter,
  desktopType,

  setShowMobileSortFilter,
}: SortFilterPropType) {
  const { sortFilter, updateSort } = useFilter();
  const updateThroughMobileView = (val?: AssetSort | AssestTypes) => {
    if (val) {
      updateSort(val as AssetSort);
    }
    if (setShowMobileSortFilter) {
      setShowMobileSortFilter(false);
    }
  };
  return (
    <>
      {desktopType ? (
        <DesktopViewSortFilter />
      ) : (
        <MobileViewSortFilter
          showMobileSortFilter={showMobileSortFilter}
          updateThroughMobileView={updateThroughMobileView}
        />
      )}
    </>
  );
}

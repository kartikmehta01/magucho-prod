import { Button } from '@/React-Bootstrap';
import { countAppliedFilters } from '../../lib/helper/functional';
import { useFilter } from '../../context/FilterHook';

export default function ClearAllFilters({
  desktopView = true,
}: {
  desktopView: boolean;
}) {
  const {
    categories,
    sortFilter,
    tags,
    vendor,
    availableLocation,
    state,
    price,
    startDate,
    endDate,
    clearAll,
  } = useFilter();
  const filters = {
    categories: categories,
    tags: tags,
    locations: availableLocation,
    vendors: vendor,
    sort: sortFilter,
    state: state,
    price: price,
    startDate: startDate,
    endDate: endDate,
  };

  if (countAppliedFilters(filters) > 1) {
    return (
      <Button variant="link" className="btn-sm text-info" onClick={clearAll}>
        CLEAR ALL
      </Button>
    );
  }
  return null;
}

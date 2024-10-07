import { countAppliedFilters } from '../../lib/helper/functional';
import { useFilter } from '../../context/FilterHook';

export default function AppliedFilters({
  desktopView,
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

  if (desktopView) {
    return (
      <h4 className="filter-title">Filters ({countAppliedFilters(filters)})</h4>
    );
  }
  return `Filter (${countAppliedFilters(filters)})`;
}

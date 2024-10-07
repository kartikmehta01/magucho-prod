import AssetsFilters, { TagsView } from '../Filters/AssetsFilter';
import AppliedFilters from '../Filters/AppliedFilters';
import ClearAllFilters from '../Filters/ClearAllFilters';
import { useFilter } from '../../context/FilterHook';
import {
  FILTER_MESSAGES,
  FilterLableUrls,
  FilterSearchUrls,
} from '@/constants';
import AddressFilter from '../Filters/AddressFilter';
import { FilterTypes } from '@/types';
import AssetFilterSearch from '../AssetFilterSearch';
import DateRangeFilter from '../Filters/DateRangeFilter';
import PriceFilter from '../Filters/PriceFilter';

export default function DesktopFilters({
  categoryList,
}: {
  categoryList?: TagsView[];
}) {
  const {
    categories,
    updateCategories,
    tags,
    updateTags,
    vendor,
    startDate,
    endDate,
    price,
    updateVendor,
    updatePrice,
    clearPriceClicked,
    clearPrice,
    clearCategory,
    clearTags,
    clearVendor,
    state,
    city,
    clearDate,
    updateCity,
    updateState,
    updateStartDate,
    updateEndDate,
    clearAddressLocation,
  } = useFilter();

  return (
    <div className="desktop-filters">
      <div className="filter-container">
        <div className="filter-heading-box">
          <AppliedFilters desktopView={true} />
          <ClearAllFilters desktopView={true} />
        </div>
        <AssetsFilters
          itemList={categories}
          updateItemList={updateCategories}
          clearItemList={clearCategory}
          filterLabel={FilterTypes.CATEGORY}
          itemTags={categoryList}
        />
        <AssetFilterSearch
          updateData={updateTags}
          clearData={clearTags}
          selectedItems={tags}
          filterLabel={FilterTypes.TAGS}
          placeholder={FILTER_MESSAGES.TAG_PLACEHOLDER}
          baseUrl={FilterSearchUrls.TAGS}
          baseUrlLabels={FilterLableUrls.TAGS}
        />
        <AssetFilterSearch
          updateData={updateVendor}
          clearData={clearVendor}
          selectedItems={vendor}
          filterLabel={FilterTypes.VENDOR}
          placeholder={FILTER_MESSAGES.COMPANY_PLACEHOLDER}
          baseUrl={FilterSearchUrls.VENDOR}
          baseUrlLabels={FilterLableUrls.VENDOR}
        />
        <AddressFilter
          state={state}
          city={city}
          updateCity={updateCity}
          updateState={updateState}
          filterLabel={FilterTypes.LOCATION}
          clearLocation={clearAddressLocation}
        />
        <PriceFilter
          updatePrice={updatePrice}
          clearFilter={clearPrice}
          filterLabel={FilterTypes.PRICE}
          selectedPrice={price}
        />

        <DateRangeFilter
          startDate={startDate}
          endDate={endDate}
          updateEndDate={updateEndDate}
          updateStartDate={updateStartDate}
          clearFilter={clearDate}
          clearClicked={clearPriceClicked}
          itemLabel={FilterTypes.AVAILABILITY}
        />
      </div>
    </div>
  );
}

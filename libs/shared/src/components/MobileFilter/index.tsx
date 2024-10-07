'use client';

import AssetsFilters, { TagsView } from '../Filters/AssetsFilter';
import { FILTER, SORT } from '@/assets/images';
import {
  FILTER_MESSAGES,
  FilterLableUrls,
  FilterSearchUrls,
} from 'constants/static';
import { useEffect, useState } from 'react';

import AddressFilter from '../Filters/AddressFilter';
import AppliedFilters from '../Filters/AppliedFilters';
import AssetFilterSearch from '../AssetFilterSearch';
import { Button } from '@/React-Bootstrap';
import ClearAllFilters from '../Filters/ClearAllFilters';
import CustomImage from '../../elements/ImageWithPlaceholder';
import DateRangeFilter from '../Filters/DateRangeFilter';
import { FilterTypes } from '@/types';
import PriceFilter from '../Filters/PriceFilter';
import SortFilter from '../Filters/SortFilter';
import { findNameForFilterValue } from '../../lib/helper/functional';
import { useFilter } from '../../context/FilterHook';

type MobileFilterPropsType = {
  categoryList?: TagsView[];
};

export default function MobileFilter({ categoryList }: MobileFilterPropsType) {
  const [showFiltersInMobile, setShowFiltersInMobile] =
    useState<boolean>(false);
  const [showMobileSortFilter, setShowMobileSortFilter] =
    useState<boolean>(false);
  const [closeBtn, setCloseBtn] = useState(false);

  const {
    categories,
    updateCategories,
    tags,
    updateTags,
    vendor,
    startDate,
    endDate,
    updateVendor,
    price,
    updatePrice,
    clearPriceClicked,
    clearPrice,
    state,
    city,
    updateCity,
    updateState,
    clearDate,
    clearAddressLocation,
    updateStartDate,
    updateEndDate,
  } = useFilter();
  const { clearCategory, clearTags, clearVendor } = useFilter();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [closeBtn]);
  const { sortFilter } = useFilter();
  return (
    <div className="mobile-filter">
      <div className="sort-btns">
        <Button
          variant="link"
          onClick={() => {
            setShowMobileSortFilter(true);
          }}
        >
          <CustomImage
            noPlaceholder={true}
            src={SORT}
            alt="Sort"
            width={18}
            height={18}
          />
          Sort by <br />
          <small>
            {sortFilter ? `(${findNameForFilterValue(sortFilter)})` : ''}
          </small>
        </Button>
        <Button
          variant="link"
          onClick={() => {
            setShowFiltersInMobile(true);
          }}
        >
          <CustomImage
            noPlaceholder={true}
            src={FILTER}
            alt="Filter"
            width={18}
            height={18}
          />
          <AppliedFilters desktopView={false} />
        </Button>
      </div>
      <SortFilter
        desktopType={false}
        showMobileSortFilter={showMobileSortFilter}
        setShowMobileSortFilter={setShowMobileSortFilter}
      />

      <div
        className={`mobile-filter-container ${
          !showFiltersInMobile && 'd-none'
        }`}
      >
        <div className="heading-with-btn">
          <div className="heading">Filters</div>
          <ClearAllFilters desktopView={false} />
        </div>
        <div className="filter-container">
          <AssetsFilters
            itemList={categories}
            updateItemList={updateCategories}
            clearItemList={clearCategory}
            filterLabel={'CATEGORY'}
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
            filterLabel="Location"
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
          <div className="bottom-btns">
            <Button
              variant="primary"
              onClick={() => {
                setCloseBtn(!closeBtn);
                setShowFiltersInMobile(false);
              }}
            >
              CLOSE
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

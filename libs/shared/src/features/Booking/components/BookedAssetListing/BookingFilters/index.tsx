import { AssestTypes } from 'types/asset';
import { AssetTypesFiltersWithoutAll } from 'constants/static';
import BookingFilterBy from '../BookingFilterBy';
import { BookingPossibleFilters } from '@/features/Booking/types';
import { Button } from '@/React-Bootstrap';
import ImageWithPlaceholder from '@/elements/ImageWithPlaceholder';
import MobileFilterByAsset from '@/components/Filters/SortFilter/MobileViewSortFilter';
import { OptionsProps } from '@/elements/Select';
import { ROLES } from '@/features/authentication/types';
import { SCAN } from '@/assets/images';
import { capitalizeFirstLetter } from 'lib/helper/functional';
import { useState } from 'react';

type BookingFiltersPropsType = {
  setStartScan: React.Dispatch<React.SetStateAction<boolean>>;
  setFilterValue: (val: BookingPossibleFilters) => void;
  setSortTableFilter: React.Dispatch<React.SetStateAction<string>>;
  sortTableFilter: string;
  filterValue: BookingPossibleFilters;
  dateRangeOptions?: OptionsProps[];
  scheduleDateRangeOptions?: OptionsProps[];
  role?: ROLES;
};

export default function bookingFilters({
  setStartScan,
  setFilterValue,
  filterValue,
  dateRangeOptions,
  scheduleDateRangeOptions,
  role,
}: BookingFiltersPropsType) {
  const [showMobileSortFilter, setShowMobileSortFilter] =
    useState<boolean>(false);
  return (
    <div
      className={`vendor-mobile-footer ${
        role === ROLES.vendor ? 'two-btn' : ''
      }`}
    >
      {role === ROLES.vendor && (
        <>
          <Button variant="link" onClick={() => setStartScan(true)}>
            <ImageWithPlaceholder
              src={SCAN}
              alt="Scan"
              width={18}
              height={18}
            />
            Scan QR
          </Button>
          <div className="divider"></div>
          <BookingFilterBy
            filterValue={filterValue}
            setFilterValue={setFilterValue}
            dateRangeOptions={dateRangeOptions}
            role={role}
            isFromBooking={true}
            scheduleDateRangeOptions={scheduleDateRangeOptions}
          />
        </>
      )}
      {role === ROLES.user && (
        <div className="mobile-filter">
          <div className="sort-btns">
            <Button
              variant="link"
              onClick={() => {
                setShowMobileSortFilter(true);
              }}
            >
              Filter by{' '}
              <span className="small-text">
                (
                {capitalizeFirstLetter(
                  `${filterValue?.assetType}s` ?? 'experiences',
                )}
                )
              </span>
            </Button>
            <BookingFilterBy
              filterValue={filterValue}
              setFilterValue={setFilterValue}
              dateRangeOptions={dateRangeOptions}
              role={role}
              isFromBooking={true}
              scheduleDateRangeOptions={scheduleDateRangeOptions}
            />
            <MobileFilterByAsset
              value={filterValue.assetType}
              options={AssetTypesFiltersWithoutAll}
              label={'Filter By'}
              showMobileSortFilter={showMobileSortFilter}
              updateThroughMobileView={(val?: string | AssestTypes) => {
                if (val === filterValue.assetType) {
                  setShowMobileSortFilter(false);
                } else {
                  setShowMobileSortFilter(false);
                  setFilterValue({ assetType: val as AssestTypes });
                }
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}

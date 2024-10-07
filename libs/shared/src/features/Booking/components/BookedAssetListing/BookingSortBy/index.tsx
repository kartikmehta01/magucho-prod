import { useEffect, useRef, useState } from 'react';

import { BookingSortOptions } from '@/features/Booking/types';
import { Button } from '@/React-Bootstrap';
import ImageWithPlaceholder from '@/elements/ImageWithPlaceholder';
import { OptionsProps } from '@/elements/Select';
import { SORT_VENDOR } from '@/assets/images';

type SortMobileViewPropType = {
  setSortTableFilter: React.Dispatch<React.SetStateAction<string>>;
  sortTableFilter: string;
};

export default function BookingSortBy({
  setSortTableFilter,
  sortTableFilter,
}: SortMobileViewPropType) {
  const filtersDropDown = useRef(null);
  const [showMobileSortFilter, setShowMobileSortFilter] =
    useState<boolean>(false);

  const findNameForFilterValue = (filterVal: string) => {
    const filterApplied = BookingSortOptions.find(
      (ele) => ele.value === filterVal,
    );
    if (filterApplied) {
      return filterApplied?.label;
    }
  };

  useEffect(() => {
    // only add the event listener when the dropdown is opened
    if (!showMobileSortFilter) return;
    function handleClick(event: any) {
      const overlayBackground =
        document.getElementsByClassName('overlay-bg')[0];
      if (
        filtersDropDown.current &&
        showMobileSortFilter &&
        overlayBackground === event.target
      ) {
        // setSortTableFilter('');
        setShowMobileSortFilter(false);
      }
    }
    window.addEventListener('click', handleClick);
    return () => window.removeEventListener('click', handleClick);
  }, [showMobileSortFilter]);

  const sortValChanged = (item: OptionsProps) => {
    if (item.value === 'Featured') {
      setSortTableFilter('');
      setShowMobileSortFilter(false);
      return;
    }
    setSortTableFilter(item.value);
    setShowMobileSortFilter(false);
  };

  return (
    <>
      <Button
        variant="link"
        onClick={() => {
          setShowMobileSortFilter(true);
        }}
      >
        <ImageWithPlaceholder
          src={SORT_VENDOR}
          alt="Sort"
          width={18}
          height={18}
        />
        Sort By
        <small>
          {sortTableFilter
            ? `(${findNameForFilterValue(sortTableFilter)})`
            : ''}
        </small>
      </Button>
      <div className="mobile-filter">
        <div
          className={`sort-by-container ${showMobileSortFilter && 'show'}`}
          ref={filtersDropDown}
        >
          {/* use "show" class to show this when user click sort btn */}
          <div className="upper-content">
            <div className="sort-heading">Sort by</div>
            {BookingSortOptions.map((item) => (
              <div
                key={item.value}
                className={`option ${
                  sortTableFilter === item.value ? 'color-grey' : ''
                }`}
                onClick={() => {
                  sortValChanged(item);
                }}
              >
                {item.label}
              </div>
            ))}
          </div>
          <div className="overlay-bg" />
        </div>
      </div>
    </>
  );
}

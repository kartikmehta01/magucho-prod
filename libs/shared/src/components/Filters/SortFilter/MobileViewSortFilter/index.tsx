import { useEffect, useRef } from 'react';

import { AllSortFilters } from '../../../../constants/static';
import { AssestTypes, AssetSort } from '@/types';
import { useFilter } from 'context/FilterHook';
import { OptionsProps } from '@/elements/Select';

type SortMobileViewPropType = {
  showMobileSortFilter?: boolean;
  updateThroughMobileView: (val?: AssetSort | AssestTypes) => void;
  options?: OptionsProps[];
  label?: string;
  value?: string;
};

export default function MobileViewSortFilter({
  showMobileSortFilter,
  updateThroughMobileView,
  label,
  options,
  value,
}: SortMobileViewPropType) {
  const filtersDropDown = useRef(null);
  const { sortFilter } = useFilter();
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
        options?.length && value
          ? updateThroughMobileView(value as AssestTypes)
          : updateThroughMobileView(undefined);
      }
    }
    window.addEventListener('click', handleClick);
    return () => window.removeEventListener('click', handleClick);
  }, [showMobileSortFilter]);
  return (
    <div
      className={`sort-by-container ${showMobileSortFilter && 'show'}`}
      ref={filtersDropDown}
    >
      {/* use "show" class to show this when user click sort btn */}
      <div className="upper-content">
        <div className="sort-heading">{label ? label : 'Sort by'}</div>
        {options?.length
          ? options.map((item) => (
              <div
                key={item.value}
                className={`c-pointer option ${value === item.value ? 'color-grey' : ''}`}
                onClick={() => {
                  updateThroughMobileView(item.value as AssestTypes);
                }}
              >
                {item.label}
              </div>
            ))
          : AllSortFilters.map((item) => (
              <div
                key={item.value}
                className={`c-pointer option ${
                  sortFilter === item.value ? 'color-grey' : ''
                }`}
                onClick={() => {
                  updateThroughMobileView(item.value as AssetSort);
                }}
              >
                {item.label}
              </div>
            ))}
      </div>
      <div className="overlay-bg" />
    </div>
  );
}

import { FILTER_BUTTON, FILTER_FILLED_BUTTON } from '@/assets/images';
import { FilterPrefix, TableFilterType } from '@/types';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import Select, { OptionsProps } from '@/elements/Select';

import { Button } from '@/React-Bootstrap';
import CustomImage from 'elements/ImageWithPlaceholder';
import Icon from '@/components/Icon';
import Input from '@/elements/Input';
import moment from 'moment';

interface Props {
  readonly filterType: TableFilterType;
  value?: string;
  columnFilter(val: string): void;
  options?: OptionsProps[];
  disabledOption?: string;
  columnLabel?: string;
  isPrefix?: boolean;
  filterRenderer?: React.ComponentType<{ onFilterChange: (value: string) => void }>;
}

interface filterInputType {
  [key: string]: () => React.ReactNode;
}

const prefixExist = (val: string) => {
  return val.startsWith(FilterPrefix);
};

const FilterButton: React.FC<Props> = ({
  filterType,
  value = '',
  columnFilter,
  options,
  disabledOption,
  columnLabel,
  isPrefix,
  filterRenderer: FilterRenderer,
}: Props): React.ReactElement => {
  const [isOpen, setIsOpen] = useState(false);
  const [filterValue, setFilterValue] = useState(value);
  const filterRef = useRef<HTMLDivElement>(null);

  const setValidValue = useCallback(
    (val?: string) => {
      if (val && prefixExist(val)) {
        setFilterValue(val.substring(5));
      } else {
        setFilterValue(val || '');
      }
    },
    [setFilterValue],
  );

  useEffect(() => {
    switch (filterType) {
      case TableFilterType.text:
        setValidValue(decodeURIComponent(value ?? ''));
        break;
      case TableFilterType.date:
        setValidValue(decodeURIComponent(value ?? ''));
        break;
      case TableFilterType.select:
        value && setFilterValue(decodeURIComponent(value));
        break;
    }
  }, [value, filterType, setValidValue]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (filterRef.current && !filterRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleFilterChange = useCallback(
    (val: string) => {
      setFilterValue(val);
      columnFilter(val);
    },
    [columnFilter],
  );

  const handleInputChange = (content: string | number | Date) => {
    handleFilterChange(content.toString());
  };

  const filterInputs: filterInputType = {
    [TableFilterType.text]: () => (
      <Input
        type="text"
        value={filterValue}
        onChange={handleInputChange}
        placeholder={`Filter ${columnLabel}`}
        name={`filter-${columnLabel}`}
        required={false}
      />
    ),
    [TableFilterType.select]: () => (
      <Select
        value={filterValue}
        onChange={(val) => handleFilterChange(val as string)}
        options={options || []}
        disabledOption={disabledOption}
        name={`filter-${columnLabel}`}
        required={false}
      />
    ),
    [TableFilterType.number]: () => (
      <Input
        type="number"
        value={filterValue}
        onChange={handleInputChange}
        placeholder={`Filter ${columnLabel}`}
        name={`filter-${columnLabel}`}
        required={false}
      />
    ),
    [TableFilterType.date]: () => (
      <Input
        type="date"
        value={filterValue}
        onChange={handleInputChange}
        placeholder={`Filter ${columnLabel}`}
        name={`filter-${columnLabel}`}
        required={false}
      />
    ),
    [TableFilterType.custom]: () => (
      FilterRenderer ? <FilterRenderer onFilterChange={handleFilterChange} /> : null
    ),
  };

  return (
    <div ref={filterRef} className="position-relative" style={{ zIndex: 1000 }}>
      <Button
        variant="link"
        className="p-0"
        onClick={() => setIsOpen(!isOpen)}
        style={{ pointerEvents: 'auto', cursor: 'pointer' }}
      >
        <CustomImage
          src={value ? FILTER_FILLED_BUTTON : FILTER_BUTTON}
          alt="filter"
          width={20}
          height={20}
          style={{ pointerEvents: 'auto' }}
        />
      </Button>
      {isOpen && (
        <div 
          className="position-absolute bg-white shadow-sm rounded p-2 mt-1" 
          style={{ 
            zIndex: 1001,
            minWidth: '200px',
            pointerEvents: 'auto'
          }}
        >
          {filterInputs[filterType]?.()}
        </div>
      )}
    </div>
  );
};

export default FilterButton;

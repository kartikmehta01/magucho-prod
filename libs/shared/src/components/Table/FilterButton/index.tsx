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
}

interface filterInputType {
  [key: string]: () => React.ReactNode;
}

const prefixExist = (val: string) => {
  return val.startsWith(FilterPrefix);
};

export const FilterButton: React.FC<Props> = ({
  filterType,
  value,
  options,
  columnFilter,
  columnLabel,
  isPrefix = true,
  disabledOption,
}: Props): React.ReactElement => {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [inputValue, setInputValue] = useState<string | undefined>(value);
  const inputRef = useRef<HTMLDivElement>(null);

  const setValidValue = useCallback(
    (val?: string) => {
      val && prefixExist(val)
        ? setInputValue(val.substring(5))
        : setInputValue(val);
    },
    [setInputValue],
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
        value && setInputValue(decodeURIComponent(value));
        break;
    }
  }, [value, filterType, setValidValue]);

  useEffect(() => {
    const handleClickOutside = (event: any) => {
      if (inputRef.current && !inputRef.current.contains(event.target)) {
        setIsModalOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleButtonClick = useCallback(() => {
    setIsModalOpen(true);
  }, []);

  const handleInputSubmit = useCallback(
    (value: any) => {
      switch (filterType) {
        case TableFilterType.text:
          columnFilter(
            isPrefix
              ? `${FilterPrefix}${encodeURIComponent(value?.trim())}`
              : encodeURIComponent(value?.trim()),
          );
          break;
        case TableFilterType.date:
          columnFilter(isPrefix ? `${FilterPrefix}${value}` : value);
          break;
        case TableFilterType.select:
          columnFilter(value);
          break;
      }
      setIsModalOpen(false);
    },
    [value],
  );

  const handleClearButtonClick = () => {
    columnFilter('');
    setInputValue('');
    setIsModalOpen(false);
  };

  const inputChange = (content?: any) => {
    setInputValue(content);
  };

  const handleKeyPress = (e: any, content: string | number | Date) => {
    if (e.key === 'Enter') {
      handleInputSubmit(content);
    }
  };

  const filterInputs: filterInputType = {
    text: (): React.ReactNode => {
      return (
        <Input
          type="text"
          placeholder={`Search for ${columnLabel}`}
          defaultValue={
            value
              ? prefixExist(decodeURIComponent(value))
                ? decodeURIComponent(value.substring(5))
                : decodeURIComponent(value)
              : ''
          }
          onChange={inputChange}
          name={`${columnLabel}`}
          required={false}
          focus={true}
          keyDownFunction={handleKeyPress}
        />
      );
    },
    date: (): React.ReactNode => {
      return (
        <Input
          type="Date"
          placeholder={`Search for ${columnLabel}`}
          defaultValue={
            value ? moment(value.substring(5)).format('YYYY-MM-DD') : ''
          }
          onChange={inputChange}
          name={`${columnLabel}`}
          required={false}
        />
      );
    },
    select: (): React.ReactNode => {
      return (
        options && (
          <Select
            name="select"
            defaultValue={value ? value : ''}
            onChange={inputChange}
            options={options}
            required={false}
            disabledOption={disabledOption}
          />
        )
      );
    },
  };

  return (
    <div className="c-pointer pos-relative ml-1">
      <CustomImage
        src={value ? FILTER_FILLED_BUTTON : FILTER_BUTTON}
        alt="category"
        width={16}
        height={16}
        className="category-bg"
        onClick={handleButtonClick}
      />
      {isModalOpen && (
        <div ref={inputRef} className="search-filter-container">
          <div className="close-btn-container">
            {filterInputs[filterType]()}

            {value && (
              <span
                onClick={handleClearButtonClick}
                className="c-pointer material-symbols-outlined"
              >
                <Icon name="close" height={18} width={18} />
              </span>
            )}
          </div>
          <Button
            className="modal-btn"
            onClick={() => {
              handleInputSubmit(inputValue);
            }}
          >
            Apply
          </Button>
        </div>
      )}
    </div>
  );
};

import { AssestTypes, FilterTypes } from '@/types';
import { Button, Collapse, Form } from '@/React-Bootstrap';
import { useCallback, useEffect, useState } from 'react';
import {
  useGetLabelsValuesQuery,
  useGetOptionsDataQuery,
} from '@/service/tagsApi';

import CustomImage from 'elements/ImageWithPlaceholder';
import { DROPARROW } from '@/assets/images';
import { FILTER_MESSAGES } from 'constants/static';
import MultiTagInput from '../MultiTagInput';
import { OptionsProps } from '@/elements/Select';
import { createLabelsFromValues } from 'lib/helper/functional';
import { usePathname } from 'next/navigation';
export interface TagsView {
  label: string;
  value: string;
}
const AssetFilterSearch = ({
  selectedItems,
  updateData,
  clearData,
  filterLabel,
  baseUrl,
  placeholder,
  baseUrlLabels,
}: {
  updateData: (item: string) => void;
  clearData: () => void;
  selectedItems: string[];
  filterLabel: FilterTypes;
  baseUrl: string;
  baseUrlLabels: string;
  placeholder?: string;
}) => {
  const currentPath = usePathname();
  const [debouncedInputValue, setDebouncedInputValue] = useState<string>('');
  const [searchText, setSearchText] = useState<string>('');
  const [listOfItems, setListOfItems] = useState<OptionsProps[]>([]);
  const [listOfSearchItems, setListOfSearchItems] = useState<OptionsProps[]>(
    [],
  );

  const [searchItemsNotExist, setSearchItemsNotExist] = useState<string[]>();
  const [typeOfAsset, setTypeOfAsset] = useState<AssestTypes | string>();
  const [filterArgs, setFilterArgs] = useState<{
    assetType?: string;
    search?: string;
  }>();
  const { data: labelsData } = useGetLabelsValuesQuery(
    {
      url: baseUrlLabels,
      select: searchItemsNotExist,
    },
    {
      skip: !baseUrlLabels || !searchItemsNotExist?.length,
    },
  );
  useEffect(() => {
    if (labelsData?.length) {
      setListOfItems([...listOfItems, ...labelsData]);
    }
  }, [labelsData]);
  const { data } = useGetOptionsDataQuery(
    {
      url: baseUrl,
      ...filterArgs,
    },
    {
      skip:
        filterLabel === FilterTypes.TAGS && filterArgs?.assetType == undefined,
    },
  );
  const getAllSearchLabels = useCallback(() => {
    if (!listOfItems?.length || !selectedItems?.length) return [];

    const filteredData = selectedItems.filter(
      (item: string) =>
        !listOfItems.some((el: OptionsProps) => el.value === item),
    );

    return filteredData;
  }, [listOfItems, selectedItems]);
  const [open, setOpen] = useState(false);

  // for updating the list in context
  const handleSetitemList = useCallback(
    (id: string) => {
      updateData(id);
    },
    [listOfItems, updateData],
  );
  useEffect(() => {
    let data = getAllSearchLabels();
    if (data?.length && !searchItemsNotExist) {
      setSearchItemsNotExist(data);
    }
  }, [selectedItems, listOfItems]);

  useEffect(() => {
    setListOfSearchItems(listOfItems);
  }, [selectedItems, listOfItems]);

  const itemExists = useCallback(
    (providedItem: OptionsProps) => {
      return listOfItems?.some((item) => item.value === providedItem.value);
    },
    [listOfItems],
  );

  // Determine the type of asset based on the current path
  const findAndSetTypeOfAsset = useCallback(() => {
    if (currentPath && filterLabel === FilterTypes.TAGS) {
      const pathNameArray = currentPath?.split('/');
      const foundElement = pathNameArray.find(
        (element) =>
          element === AssestTypes.EXPERIENCE ||
          element === AssestTypes.TRAINING,
      );
      setTypeOfAsset(foundElement);
    }
  }, [currentPath, filterLabel]);
  useEffect(() => {
    findAndSetTypeOfAsset();
  }, [currentPath, filterLabel]);

  useEffect(() => {
    if (open && baseUrl) {
      setFilterArgs({ assetType: typeOfAsset });
    }
  }, [open, typeOfAsset]);
  // list of data we got from backend
  useEffect(() => {
    if (searchText && data?.length) {
      setListOfSearchItems(data);
      return;
    }
    if (data?.length) {
      setListOfItems(data);
      setListOfSearchItems(data);
    }
  }, [data, searchText]);

  useEffect(() => {
    // Debouncing implementation here
    const timeoutId = setTimeout(() => {
      setDebouncedInputValue(searchText);
    }, 500);
    return () => clearTimeout(timeoutId);
  }, [searchText, 500]);

  // For Creating a new Item from search Results
  const handleCreateNewItem = useCallback(
    (item: OptionsProps) => {
      if (!itemExists(item)) {
        setListOfItems([...listOfItems, item] as OptionsProps[]);
      }
    },
    [listOfItems, createLabelsFromValues, setListOfItems],
  );
  // For handling the search results
  const handleSearch = useCallback(
    (item: string) => {
      if (item === '') {
        setListOfSearchItems(listOfItems);
      }
      if (item.length >= 3) {
        setSearchText(encodeURIComponent(item));
      }
    },
    [typeOfAsset, listOfItems],
  );
  const filterSuggestions = useCallback(
    (data: OptionsProps[]) => {
      const filteredData = data?.filter((el) => {
        // Check if the value of the current element is not included in selectedItems
        return !selectedItems?.includes(el.value);
      });
      return filteredData ?? []; // Return the filtered data
    },
    [selectedItems],
  ); // Include selectedItems in the dependency array

  useEffect(() => {
    if (debouncedInputValue && baseUrl) {
      if (typeOfAsset) {
        setFilterArgs({
          assetType: typeOfAsset,
          search: debouncedInputValue,
        });
      } else {
        setFilterArgs({ search: debouncedInputValue });
      }
    }
  }, [debouncedInputValue, baseUrl, typeOfAsset]);
  return (
    <div className="filter-box full-width">
      <div className="header-with-btn" onClick={() => setOpen(!open)}>
        <Button
          variant="link"
          aria-controls="category-text"
          aria-expanded={open}
        >
          <CustomImage
            noPlaceholder={true}
            src={DROPARROW}
            alt="Drop arrow"
            width={12}
            height={12}
          />
          {filterLabel}{' '}
          {selectedItems.length > 0 && `(${selectedItems.length})`}
        </Button>
        {selectedItems.length > 0 && (
          <Button variant="link" className="clr-btn" onClick={clearData}>
            Clear
          </Button>
        )}
      </div>
      <Collapse in={open}>
        <div className="tags-container search-bar">
          <div className="custom-checkbox tags">
            <MultiTagInput
              name="tags"
              errors={{}}
              showSelectedTags={false}
              renderTag={false}
              onInput={(e: string) => handleSearch(e)}
              required={false}
              suggestions={
                filterSuggestions(
                  listOfSearchItems ? listOfSearchItems : data ?? [],
                ) ?? []
              }
              placeholder={placeholder ?? FILTER_MESSAGES.DEFAULT_MEESAGE}
              allowNew={false}
              updateData={updateData}
              handleCreateNewItem={handleCreateNewItem}
              defaultTags={createLabelsFromValues(selectedItems ?? [])}
            />
            {selectedItems &&
              selectedItems?.length > 0 &&
              listOfItems?.map(
                (item: TagsView, index: number) =>
                  selectedItems.includes(item?.value) && (
                    <Form.Check
                      checked={selectedItems.includes(item?.value) ?? false}
                      id={`${new Date().getTime()}${item.value}${index}`}
                      key={index}
                      label={item.label}
                      onChange={() => handleSetitemList(item.value)}
                    />
                  ),
              )}
          </div>
        </div>
      </Collapse>
    </div>
  );
};

export default AssetFilterSearch;

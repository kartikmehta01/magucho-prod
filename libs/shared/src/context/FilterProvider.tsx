'use client';

import { AssetSort } from '@/types';
import FilterContext from './FilterContext';
import { ReactNode } from 'react';
import { useState } from 'react';

export function FilterProvider({ children }: { children: ReactNode }) {
  const [categories, setCategories] = useState<string[]>([]);
  const [state, setState] = useState<string | undefined>(undefined);
  const [startDate, setStartDate] = useState<string | undefined>(undefined);
  const [endDate, setEndDate] = useState<string | undefined>(undefined);
  const [city, setCity] = useState<string | undefined>(undefined);
  const [sortFilter, setSortFilter] = useState<AssetSort | undefined>(
    undefined,
  );
  const [price, setPrice] = useState<string | undefined>(undefined);
  const [clearPriceClicked, setClearPriceClicked] = useState<boolean>(false);
  const [SLIDES, setSLIDES] = useState<string[]>([]);
  const [rating, setRating] = useState<number>(0);
  const [tags, setTags] = useState<string[]>([]);
  const [vendor, setVendor] = useState<string[]>([]);
  const [availableLocation, setAvailableLocation] = useState<string[]>([]);

  const updateCategories = (name: string | string[]) => {
    if (typeof name === 'object') {
      setCategories(name);
    } else if (
      !categories ||
      categories.length === 0 ||
      !categories.includes(name)
    ) {
      setCategories(categories ? [...categories, name] : [name]);
    } else {
      setCategories(categories.filter((item) => item !== name));
    }
  };

  const updateVendor = (name: string | string[]) => {
    if (typeof name === 'object') {
      setVendor(name);
    } else if (!vendor || !vendor.includes(name)) {
      setVendor(vendor ? [...vendor, name] : [name]);
    } else {
      setVendor(vendor.filter((item) => item !== name));
    }
  };

  const updateStartDate = (value: string) => {
    setStartDate(value);
  };
  const updatePrice = (value: string) => {
    if (price === value) {
      setPrice(undefined);
    } else {
      setPrice(value);
    }
  };
  const updateEndDate = (value: string) => {
    setEndDate(value);
  };

  const updateRating = (value: number) => {
    setRating(value);
  };
  const updateTags = (tag: string | string[]) => {
    if (typeof tag === 'object') {
      setTags(tag);
    } else if (!tags || !tags.includes(tag)) {
      setTags(tags ? [...tags, tag] : [tag]);
    } else {
      setTags(tags.filter((item) => item !== tag));
    }
  };

  const updateAvailableLocation = (name: string | string[]) => {
    if (typeof name === 'object') {
      setAvailableLocation(name);
    } else if (!availableLocation || !availableLocation.includes(name)) {
      setAvailableLocation(
        availableLocation ? [...availableLocation, name] : [name],
      );
    } else {
      setAvailableLocation(availableLocation.filter((item) => item !== name));
    }
  };

  const clearCategory = () => {
    setCategories([]);
  };
  const clearTags = () => {
    setTags([]);
  };
  const clearVendor = () => {
    setVendor([]);
  };
  const clearDate = () => {
    setStartDate(undefined);
    setEndDate(undefined);
  };
  const clearLocation = () => {
    setAvailableLocation([]);
  };
  const clearSort = () => {
    setSortFilter(undefined);
  };
  const clearPrice = () => {
    setPrice(undefined);
  };
  const clearAddressLocation = () => {
    setState(undefined);
    setCity(undefined);
  };
  const updateSort = (name: AssetSort) => {
    setSortFilter(name);
  };
  const updateState = (name: string) => {
    setState(name);
  };
  const updateCity = (name: string) => {
    setCity(name);
  };

  const updateSLIDES = (value: string[]) => {
    setSLIDES(value);
  };

  const clearAll = () => {
    clearCategory();
    clearLocation();
    clearPrice();
    clearTags();
    clearVendor();
    clearSort();
    clearAddressLocation();
    clearDate();
  };

  const value = {
    categories,
    sortFilter,
    SLIDES,
    rating,
    tags,
    state,
    city,
    vendor,
    startDate,
    endDate,
    availableLocation,
    clearPriceClicked,
    clearAddressLocation,
    updateAvailableLocation,
    updateVendor,
    updateSort,
    updateTags,
    updateState,
    updateStartDate,
    updateEndDate,
    updateCity,
    updateCategories,
    clearCategory,
    clearTags,
    updatePrice,
    clearVendor,
    clearLocation,
    clearPrice,
    updateRating,
    updateSLIDES,
    clearAll,
    clearSort,
    clearDate,
    price,
  };
  return (
    <FilterContext.Provider value={value}>{children}</FilterContext.Provider>
  );
}

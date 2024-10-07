import { AssetSort } from '@/types';
import { createContext } from 'react';

type FilterContextType = {
  categories: string[];
  sortFilter: AssetSort | undefined;
  SLIDES: string[];
  rating: number;
  tags: string[];
  vendor: string[];
  availableLocation: string[];
  clearPriceClicked: boolean;
  state?: string;
  city?: string;
  startDate?: string;
  endDate?: string;
  updateAvailableLocation: (name: string) => void;
  updateVendor: (name: string) => void;
  updateSort: (name: AssetSort) => void;
  updateState: (name: string) => void;
  updateCity: (name: string) => void;
  updateStartDate: (name: string) => void;
  updateEndDate: (name: string) => void;
  updateCategories: (name: string) => void;
  updateRating: (name: number) => void;
  clearCategory: () => void;
  clearAddressLocation: () => void;
  clearTags: () => void;
  clearVendor: () => void;
  clearLocation: () => void;
  clearPrice: () => void;
  clearAll: () => void;
  clearSort: () => void;
  clearDate: () => void;
  updateTags: (tag: string) => void;
  updateSLIDES: (value: string[]) => void;
  updatePrice: (value: string) => void;
  price?: string;
};

const filterContextDefaultValues: FilterContextType = {
  categories: [],
  sortFilter: undefined,
  SLIDES: [],
  rating: 1,
  tags: [],
  vendor: [],
  price: undefined,
  availableLocation: [],
  state: undefined,
  startDate: undefined,
  endDate: undefined,
  city: undefined,
  clearPriceClicked: false,
  updateAvailableLocation: () => {
    return;
  },
  updateVendor: () => {
    return;
  },
  updateSort: () => {
    return;
  },
  updateCategories: () => {
    return;
  },
  updateState: () => {
    return;
  },
  updateCity: () => {
    return;
  },
  updateTags: () => {
    return;
  },
  clearCategory: () => {
    return;
  },
  clearAddressLocation: () => {
    return;
  },
  clearTags: () => {
    return;
  },
  clearVendor: () => {
    return;
  },
  clearLocation: () => {
    return;
  },
  clearPrice: () => {
    return;
  },
  clearAll: () => {
    return;
  },
  clearSort: () => {
    return;
  },
  updateRating: () => {
    return;
  },
  updatePrice: () => {
    return;
  },
  updateSLIDES: () => {
    return;
  },
  updateStartDate: () => {
    return;
  },
  updateEndDate: () => {
    return;
  },
  clearDate: () => {
    return;
  },
};

const FilterContext = createContext<FilterContextType>(
  filterContextDefaultValues,
);

export default FilterContext;

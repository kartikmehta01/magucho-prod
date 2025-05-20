'use client';

import { useEffect, useMemo } from 'react';

import useFilteredUrlParams, {
  ObjectFilteredItem,
  StateFuncType,
} from '../../hooks/useFilteredUrlParams';
import { usePathname, useRouter } from 'next/navigation';
import { useFilter } from '../../context/FilterHook';
import { AssetSort } from '@/types';

export default function UrlFilterParser() {
  const {
    categories,
    sortFilter,
    tags,
    vendor,
    availableLocation,
    updateCategories,
    updateSort,
    updateAvailableLocation,
    updateTags,
    updateVendor,
    state,
    city,
    startDate,
    price,
    updatePrice,
    endDate,
    updateCity,
    updateState,
    updateStartDate,
    updateEndDate,
  } = useFilter();
  const urlValue: ObjectFilteredItem[] = useMemo(
    () => [
      {
        key: 'categories',
        value: categories,
        setStateFunc: updateCategories as StateFuncType,
      },
      {
        key: 'sort',
        value: sortFilter,
        setStateFunc: (val: string | string[] | number) => {
          if (
            typeof val === 'string' &&
            Object.values(AssetSort).includes(val as AssetSort)
          ) {
            updateSort(val as AssetSort);
          } else if (
            Array.isArray(val) &&
            Object.values(AssetSort).includes(val[0] as AssetSort)
          ) {
            updateSort(val[0] as AssetSort);
          }
        },
      },
      {
        key: 'tags',
        value: tags,
        setStateFunc: updateTags as StateFuncType,
      },
      {
        key: 'vendors',
        value: vendor,
        setStateFunc: updateVendor as StateFuncType,
      },
      {
        key: 'locations',
        value: availableLocation,
        setStateFunc: (val: string | string[] | number) => {
          if (typeof val === 'string') {
            updateAvailableLocation(val);
          } else if (Array.isArray(val) && val?.length) {
            updateAvailableLocation(val[0]);
          }
        },
      },
      {
        key: 'state',
        value: state,
        setStateFunc: (val: string | string[] | number) => {
          if (typeof val === 'string') {
            updateState(val);
          } else if (Array.isArray(val)) {
            updateState(val[0]);
          }
        },
      },
      {
        key: 'startDate',
        value: startDate,
        setStateFunc: (val: string | string[] | number) => {
          if (typeof val === 'string') {
            updateStartDate(val);
          } else if (Array.isArray(val)) {
            updateStartDate(val[0]);
          }
        },
      },
      {
        key: 'endDate',
        value: endDate,
        setStateFunc: (val: string | string[] | number) => {
          if (typeof val === 'string') {
            updateEndDate(val);
          } else if (Array.isArray(val)) {
            updateEndDate(val[0]);
          }
        },
      },
      {
        key: 'price',
        value: price,
        setStateFunc: (val: string | string[] | number) => {
          if (typeof val === 'string') {
            updatePrice(val);
          } else if (Array.isArray(val)) {
            updatePrice(val[0]);
          }
        },
      },
      {
        key: 'city',
        value: city,
        setStateFunc: (val: string | string[] | number) => {
          if (typeof val === 'string') {
            updateCity(val);
          } else if (Array.isArray(val)) {
            updateCity(val[0]);
          }
        },
      },
    ],
    [
      categories,
      sortFilter,
      tags,
      vendor,
      availableLocation,
      city,
      state,
      startDate,
      endDate,
      price,
    ],
  );
  const pathName = usePathname();
  const router = useRouter();
  const { paramsUrl, setUrlFilters } = useFilteredUrlParams(urlValue);

  useEffect(() => {
    setUrlFilters(urlValue);
  }, [urlValue, pathName]);

  useEffect(() => {
    paramsUrl ? router.push((pathName ?? '') + '?' + paramsUrl) : router.push(pathName ?? '');
  }, [paramsUrl, router, pathName]);
  return <></>;
}

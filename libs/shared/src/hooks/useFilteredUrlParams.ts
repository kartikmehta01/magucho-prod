import { useSearchParams } from 'next/navigation';
import { createBrowserHistory } from 'history';
import type { Update } from 'history';

import { useCallback, useEffect, useMemo, useState } from 'react';

export interface ObjectFilteredItem {
  key: string;
  value?: string | string[] | number;
  setStateFunc: StateFuncType;
}

// function findUncommonStrings(arr1: string[], arr2: string[]): string[] {
//   const set = new Set(arr1);
//   const uncommon: string[] = [];
//   for (const str of arr2) {
//     if (!set.has(str)) {
//       uncommon.push(str);
//     } else {
//       set.delete(str);
//     }
//   }
//   for (const str of set) {
//     uncommon.push(str);
//   }
//   return uncommon;
// }

export type StateFuncType = (value: string | string[] | number) => void;

export default function useFilteredUrlParams(objects: ObjectFilteredItem[]) {
  const history = createBrowserHistory();

  const currentUrl = useSearchParams();
  const searchParams = useMemo(
    () => new URLSearchParams(currentUrl ? currentUrl.toString() : ''),
    [currentUrl],
  );

  const [urlFilters, setUrlFilters] = useState<ObjectFilteredItem[]>(objects);
  const [paramsUrl, setParamsUrl] = useState<string>('');
  const [isUrlStage, setIsUrlStage] = useState<boolean>(true);
  const [isClicked, setIsClicked] = useState<boolean>(false);

  // const updateArrayAtOnce = useCallback(
  //   (
  //     setStateFunc: StateFuncType,
  //     key: string,
  //     paramsValue: string[],
  //     value: string | number | string[],
  //   ) => {
  //     const uniqueVal =
  //       Array.isArray(value) && findUncommonStrings(value, paramsValue);
  //     uniqueVal &&
  //       uniqueVal.forEach((item) => {
  //         if (Array.isArray(value) && !value.includes(item)) {
  //           setStateFunc(item);
  //         } else {
  //           searchParams.append(key, item);
  //         }
  //       });
  //   },
  //   [searchParams],
  // );

  const isStateEmpty = useCallback(
    (paramsValue?: string[], value?: string | number | string[]) => {
      return (
        (!value || (Array.isArray(value) && value.length === 0)) &&
        paramsValue &&
        paramsValue.length > 0
      );
    },
    [],
  );

  const isUrlEmpty = useCallback(
    (paramsValue?: string[], value?: string | number | string[]) => {
      return value && (!paramsValue || paramsValue.length === 0);
    },
    [],
  );

  const doBothExist = useCallback(
    (paramsValue?: string[], value?: string | number | string[]) => {
      if (Array.isArray(value)) {
        return value.length > 0 && paramsValue && paramsValue.length;
      } else {
        return value && paramsValue && paramsValue.length;
      }
    },
    [],
  );

  const updateWhenUrlEmpty = useCallback(
    (key: string, value?: string | number | string[]) => {
      if (Array.isArray(value)) {
        value.forEach((item) => {
          if (!searchParams.has(key)) {
            searchParams.set(key, item);
          } else {
            searchParams.append(key, item);
          }
        });
      } else {
        searchParams.set(key, `${value}`);
      }
    },
    [searchParams],
  );

  const isStateIsNotArray = useCallback(
    (paramsValue?: string[], value?: string | number | string[]) => {
      return (
        value && !Array.isArray(value) && paramsValue && paramsValue.length
      );
    },
    [],
  );

  const updateStateAndUrl = useCallback(
    (key: string, value: string | number | string[]) => {
      searchParams.delete(key);
      Array.isArray(value)
        ? value.forEach((item: string) => {
            if (!searchParams.has(key)) {
              searchParams.set(key, item);
            } else {
              searchParams.append(key, item);
            }
          })
        : value && searchParams.set(key, value as string);
    },
    [searchParams],
  );
  // Kept the code commented if needed in future.
  const urlToState = useCallback(() => {
    urlFilters.forEach(({ key, value, setStateFunc }) => {
      const paramsValue = searchParams.getAll(key);
      // if (isStateEmpty(paramsValue, value)) {
      setStateFunc(paramsValue);
      // } else if (isUrlEmpty(paramsValue, value)) {
      //   updateWhenUrlEmpty(key, value);
      // }
      //  else if (doBothExist(paramsValue, value)) {
      //   value && updateArrayAtOnce(setStateFunc, key, paramsValue, value);
      // }
    });
    setParamsUrl(searchParams.toString());
    setIsUrlStage(false);
  }, [
    // doBothExist,
    // isStateEmpty,
    // isUrlEmpty,
    searchParams,
    // updateArrayAtOnce,
    // updateWhenUrlEmpty,
    urlFilters,
  ]);

  const stateToUrl = useCallback(() => {
    urlFilters.forEach(({ key, value, setStateFunc }) => {
      const paramsValue = searchParams.getAll(key);
      if (isStateEmpty(paramsValue, value)) {
        searchParams.delete(key);
      } else if (isUrlEmpty(paramsValue, value)) {
        updateWhenUrlEmpty(key, value);
      } else if (doBothExist(paramsValue, value)) {
        value && updateStateAndUrl(key, value);
      } else if (isStateIsNotArray()) {
        searchParams.set(key, `${value}`);
      }
    });
    setParamsUrl(searchParams.toString());
  }, [
    doBothExist,
    isStateEmpty,
    isStateIsNotArray,
    isUrlEmpty,
    searchParams,
    updateStateAndUrl,
    updateWhenUrlEmpty,
    urlFilters,
  ]);

  useEffect(() => {
    history.listen((update: Update) => {
      if (update.action === 'POP' || update.action === 'PUSH') {
        setIsUrlStage(true);
      }
    });
  }, [history]);

  useEffect(() => {
    const handleOnClick = () => {
      setIsUrlStage(false);
      setIsClicked(true);
      setTimeout(() => {
        setIsClicked(false);
      }, 200);
    };
    document.body.addEventListener('click', handleOnClick);
    return () => {
      document.body.removeEventListener('click', handleOnClick);
    };
  }, [stateToUrl, urlFilters]);

  useEffect(() => {
    if (isUrlStage) {
      urlToState();
    }
  }, [urlFilters, isUrlStage, urlToState]);

  useEffect(() => {
    if (!isUrlStage && isClicked) {
      stateToUrl();
    }
  }, [urlFilters, isUrlStage, stateToUrl, isClicked]);

  return { paramsUrl, setUrlFilters };
}

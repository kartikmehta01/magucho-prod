import { useEffect, useMemo, useState } from 'react';

import { flatten } from 'lodash';

interface IuseListDataPerPageProps<T> {
  data?: T[];
  pageNumber?: number;
  scrollToTop?: () => void;
}

interface IperPageProps<T> {
  [key: number]: T[];
}

const useListDataPerPage = <T>({
  data,
  pageNumber,
  scrollToTop,
}: IuseListDataPerPageProps<T>) => {
  const [perPageList, setPerPageList] = useState<IperPageProps<T>[]>([]);

  useEffect(() => {
    if (data && pageNumber) {
      // Create a new object for the current page
      const newPageData: IperPageProps<T> = { [pageNumber]: data };
      if (pageNumber === 1 || pageNumber === undefined) {
        setPerPageList([newPageData]);
        if (scrollToTop) {
          setTimeout(() => {
            scrollToTop();
          }, 100);
        }
      } else {
        setPerPageList((prev) => [...prev, newPageData]);
      }
    }
  }, [data, pageNumber, scrollToTop]);

  const flatList = useMemo(() => {
    // Flatten the array of objects into a single array of items
    // using only the values of each page
    return flatten(perPageList.map((page) => Object.values(page).flat()));
  }, [perPageList]);

  return { flatList };
};

export default useListDataPerPage;

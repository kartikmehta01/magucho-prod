import { useEffect, useState } from 'react';

import CustomImage from 'elements/ImageWithPlaceholder';
import { Form } from '@/React-Bootstrap';
import Input from '@/elements/Input';
import { PAGING_DOTS } from '@/constants';
import { PaginationInfo } from '../../types';
import { SEARCH } from '@/assets/images';
import { usePagingList } from './usePagingList';

type PaginationListPropType = {
  siblingCount: number;
  onPageChange: (pageNumber: number) => void;
  onNext: (currentPage?: number) => void;
  onPrev: (currentPage?: number) => void;
} & PaginationInfo;

const PaginationList = ({
  totalCount,
  limit,
  siblingCount = 1,
  currentPage,
  totalPage,
  onPageChange,
  onNext,
  onPrev,
}: PaginationListPropType) => {
  const [possiblePage, setPossiblePage] = useState<number>(1);
  const paginationRange = usePagingList(
    totalCount,
    limit,
    siblingCount,
    currentPage,
  );

  const onChange = (e: number | string) => {
    e = typeof e === 'string' ? parseInt(e) : e;
    if (e > totalPage) {
      setPossiblePage(totalPage);
    } else if (totalPage === 0 || e <= 1) {
      setPossiblePage(1);
    } else {
      setPossiblePage(e);
    }
  };

  const handleKeyPress = (e: any, content: string | number | Date) => {
    if (e.key === 'Enter') {
      e.preventDefault(); // Prevent form submission
      onClick();
    }
  };

  const onClick = () => {
    if (possiblePage >= 1 && currentPage !== possiblePage) {
      onPageChange(possiblePage);
    }
  };

  useEffect(() => {
    if (currentPage !== undefined && currentPage !== possiblePage) {
      setPossiblePage(currentPage);
    }
  }, [currentPage]);

  return (
    <ul className="pagination">
      {totalPage >= 7 && (
        <li className="pagination-item pagination-search">
          <Form className="jump-to-page-container">
            <Input
              type="number"
              placeholder="Jump To"
              name="main-search"
              value={possiblePage ?? 1}
              onChange={onChange}
              required={false}
              className="search-input"
              keyDownFunction={handleKeyPress}
            />
            <CustomImage
              noPlaceholder={true}
              className="search-icon"
              src={SEARCH}
              alt="Search"
              onClick={onClick}
              width={20}
              height={20}
            />
          </Form>
        </li>
      )}
      <li
        className={`pagination-item ${currentPage === 1 ? 'disabled' : ''}`}
        onClick={() => onPrev(currentPage)}
        aria-hidden={currentPage === 1}
      >
        <div className="arrow left" />
      </li>
      {paginationRange &&
        paginationRange.map((pageNumber, index) => {
          if (pageNumber === PAGING_DOTS) {
            return (
              <li key={index} className="pagination-item dots">
                &#8230;
              </li>
            );
          }
          const numericPageNumber =
            typeof pageNumber === 'string'
              ? parseInt(pageNumber, 10)
              : pageNumber;
          return (
            <li
              key={index}
              className={`pagination-item ${
                pageNumber === currentPage ? 'active' : ''
              }`}
              onClick={() => onPageChange(numericPageNumber)}
            >
              {pageNumber}
            </li>
          );
        })}
      <li
        className={`pagination-item ${
          totalPage === currentPage ? 'disabled' : ''
        }`}
        onClick={() => onNext(currentPage)}
        aria-hidden={totalPage === currentPage}
      >
        <div className="arrow right" />
      </li>
    </ul>
  );
};

export default PaginationList;

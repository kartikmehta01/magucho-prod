import React, { useCallback, useEffect, useLayoutEffect, useRef } from 'react';

import { Row } from '@/React-Bootstrap';
import { useAppSelector } from '../../../../hooks/storeHook';

type InfiniteScrollerPropType = {
  next: () => void;
  height: string;
  children: React.ReactNode;
  extraClass?: string;
};

export default function InfiniteScroller({
  next,
  height = '400px',
  children,
  extraClass = '',
}: InfiniteScrollerPropType) {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const { pageLoader } = useAppSelector((state) => state.loadingSlice);
  const isLoading = useRef<boolean>();
  useEffect(() => {
    isLoading.current = pageLoader;
  }, [pageLoader]);
  const handleScroll = useCallback(() => {
    const scroller = scrollerRef.current;
    const isScrollNearBottom =
      scroller &&
      scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 50;
    if (isScrollNearBottom && !isLoading.current) {
      next();
    }
  }, [next, scrollerRef, isLoading]);

  useLayoutEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return undefined;
    scroller.addEventListener('scroll', handleScroll, true);

    return () => {
      scroller.removeEventListener('scroll', handleScroll, true);
    };
  }, [scrollerRef, handleScroll]);

  return (
    <Row
      ref={scrollerRef}
      className={`scrollbar ${extraClass}`}
      style={{ height: height }}
    >
      {children}
    </Row>
  );
}

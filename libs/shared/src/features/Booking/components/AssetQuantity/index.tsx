'use client';

import { useAppDispatch, useAppSelector } from '@/hooks';
import { useEffect, useState } from 'react';

import { BookingAssetInfo } from '../../types';
import { Button } from '@/React-Bootstrap';
import Icon from '@/components/Icon';
import { setBookingAsset } from '@/segments/booking.slice';

export default function AssetQuantity({
  maxQuantity,
  price,
}: {
  maxQuantity: number;
  price: number;
}) {
  const { assetInfo } = useAppSelector((state) => state.bookingSlice);
  const dispatch = useAppDispatch();
  const [count, setCount] = useState(0);
  const [prevCount, setPrevCount] = useState(0);

  const handleIncrementCounter = () => {
    if (count <= maxQuantity) {
      setCount((prevState) => prevState + 1);
    }
  };

  const handleDecrementCounter = () => {
    if (count > 0) {
      setCount((prevState) => prevState - 1);
    }
  };
  useEffect(() => {
    if (count > -1 && prevCount !== count && assetInfo) {
      setPrevCount(count);
      if (!('price' in assetInfo)) {
        dispatch(
          setBookingAsset({
            ...assetInfo,
            price: price,
            bookingQuantity: count,
          } as BookingAssetInfo),
        );
      } else {
        dispatch(
          setBookingAsset({
            ...assetInfo,
            bookingQuantity: count,
          } as BookingAssetInfo),
        );
      }
    }
  }, [count]);

  useEffect(() => {
    if (
      assetInfo &&
      assetInfo?.bookingQuantity &&
      assetInfo?.bookingQuantity >= 0
    ) {
      setCount(assetInfo.bookingQuantity);
    } else {
      setCount(0);
    }
  }, [assetInfo]);
  return (
    <div className="btn-group counter-container">
      <Button
        variant="outline-primary"
        className="btn-sm"
        onClick={handleIncrementCounter}
      >
        <span className="material-symbols-outlined">
          <Icon name="add" height={20} width={20} />
        </span>
      </Button>
      <p>{count}</p>
      <Button
        variant="outline-primary"
        className="btn-sm"
        onClick={handleDecrementCounter}
      >
        <span className="material-symbols-outlined">
          <Icon name="remove" height={20} width={20} />
        </span>
      </Button>
    </div>
  );
}

import { DOWN_ARROW, SORT_IMAGE, UP_ARROW } from '@/assets/images';

import CustomImage from 'elements/ImageWithPlaceholder';
import React from 'react';
import { SortOrder } from '@/types';

interface Props {
  readonly sortOrder: SortOrder;
  isSorted: boolean;
  columnSorting(): void;
}

export const SortIndicator: React.FC<Props> = ({
  sortOrder,
  isSorted = false,
  columnSorting,
}: Props): React.ReactElement => {
  return (
    <div onClick={columnSorting} className="c-pointer ml-1">
      <CustomImage
        src={
          sortOrder && isSorted
            ? sortOrder === SortOrder.ascending
              ? UP_ARROW
              : DOWN_ARROW
            : SORT_IMAGE
        }
        alt="category"
        width={16}
        height={16}
        className="category-bg"
      />
    </div>
  );
};

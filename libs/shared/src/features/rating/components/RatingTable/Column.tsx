import { ColumnDefinition, ColumnType } from '@/types';
import { RatingManagementAction, ReviewsResponse } from '../../types';
import {
  TableActionDescriptor,
  actionsRenderer,
} from '@/components/Table/ActionRenderers';

import ImageWithPlaceholder from '@/elements/ImageWithPlaceholder';
import { PRODUCTIMAGE } from '@/assets/images';
import { transformType } from '@/types';

// Assuming you have defined the columns like this:-
export const actionLabels: {
  [key in RatingManagementAction]: TableActionDescriptor;
} = {
  [RatingManagementAction.VIEW]: {
    label: 'View Details',
    color: 'black',
  },
  [RatingManagementAction.DELETE]: {
    label: 'DELETE',
    color: 'black',
  },
  [RatingManagementAction.NONE]: {
    label: 'NONE',
    color: 'black',
    isDisabled: true,
  },
};

export const RatingTableHeaders: ReadonlyArray<
  ColumnDefinition<ReviewsResponse>
> = [
  {
    name: 'fullName',
    label: 'User Name',
    width: '20%',
    type: ColumnType.text,
    transform: transformType.BOLD,
  },
  {
    name: 'profilePic',
    label: 'Profile Picture',
    width: '20%',
    type: ColumnType.custom,
    isShowTooltip: false,
    render: (item: ReviewsResponse): React.ReactNode => {
      return (
        <ImageWithPlaceholder
          src={item.profilePic ? item.profilePic : PRODUCTIMAGE}
          width={100}
          height={100}
          alt="Picture"
          className="product-image"
        />
      );
    },
  },
  {
    name: 'review',
    label: 'Review',
    width: '20%',
    type: ColumnType.text,
    transform: transformType.SHORTEN,
  },
  {
    name: 'ratings',
    label: 'Avg. Rating',
    width: '10%',
    isShowTooltip: false,
    type: ColumnType.custom,
    render: (item: ReviewsResponse): React.ReactNode => {
      const avgRating = () => {
        let ratingSum = 0;
        item.ratings.map((item) => {
          ratingSum += item.value;
        });
        return (ratingSum / item.ratings.length).toFixed(1);
      };
      return <p>{avgRating()}</p>;
    },
  },
  {
    name: 'createdAt',
    label: 'Reviewed At',
    width: '20%',
    type: ColumnType.date,
  },
  {
    name: 'id',
    label: 'Actions',
    width: '10%',
    isShowTooltip: false,
    type: ColumnType.custom,
    render: actionsRenderer<ReviewsResponse, RatingManagementAction>(
      actionLabels,
    ),
  },
];

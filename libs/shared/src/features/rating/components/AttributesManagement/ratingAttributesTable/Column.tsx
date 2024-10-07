import { ColumnDefinition, ColumnType, TableFilterType } from '@/types';

import { AttributesItem } from '../../../types';
import { Button } from '@/React-Bootstrap';
import { DELETE } from '@/assets/images';
import ImageWithPlaceholder from '@/elements/ImageWithPlaceholder';
import { transformType } from '@/types';

export function getAttributeHeaders(
  showConfirmationModal: (id: string) => void,
): readonly ColumnDefinition<AttributesItem>[] {
  const AttributesHeaders: ReadonlyArray<ColumnDefinition<AttributesItem>> = [
    {
      name: 'label',
      label: 'Label',
      width: '45%',
      type: ColumnType.text,
      transform: transformType.BOLD,
    },
    {
      name: 'name',
      label: 'Name',
      width: '45%',
      type: ColumnType.text,
      transform: transformType.BOLD,
    },
    {
      name: 'id',
      label: 'Actions',
      width: '10%',
      isShowTooltip: false,
      type: ColumnType.custom,
      render: (item: AttributesItem): React.ReactNode => {
        return (
          <ImageWithPlaceholder
            src={DELETE}
            alt="Delete"
            width={24}
            height={24}
            className="delete-icon"
            onClick={() => {
              showConfirmationModal(item.id);
            }}
          />
        );
      },
    },
  ];

  return AttributesHeaders;
}

import { AssetSearchResult } from '../types';
import CustomImage from '../../../elements/ImageWithPlaceholder';
import { ImageAssetTypeIcon } from '../constants';
import Link from 'next/link';
import { memo } from 'react';

interface ItemProps {
  item: AssetSearchResult;
  onClick(): void;
}

const Item = ({ item, onClick }: ItemProps) => {
  return (
    <li>
      <Link onClick={onClick} href={`/${item.assetType}/${item.slug}`}>
        <CustomImage
          noPlaceholder={true}
          src={ImageAssetTypeIcon[item.assetType]}
          alt="Product"
          width={24}
          height={24}
        />
        <span>{item.name}</span>
      </Link>
    </li>
  );
};

export default memo(Item);

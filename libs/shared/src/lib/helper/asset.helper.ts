import { AssestTypes, AssetListingItem } from '../../types/asset';

interface getAssetMappedUrlProps {
  assetItem: AssetListingItem;
  typeOfAsset: AssestTypes;
}
export const getAssetMappedUrl = ({
  assetItem,
  typeOfAsset,
}: getAssetMappedUrlProps) => {
  return `/${typeOfAsset}/${assetItem.slug}`;
};

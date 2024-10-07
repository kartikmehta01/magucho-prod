import { AssestTypes, CommissionPricing } from '@/types';
import { BasePriceBodyData, basePriceUrl } from '../types';

export const basePriceValidation = (
  basePrice: number,
  maxPrice: number,
  minPrice: number,
  setExternalError: React.Dispatch<React.SetStateAction<string>>,
): boolean => {
  if (basePrice <= maxPrice && basePrice >= minPrice) {
    setExternalError('');
    return true;
  } else {
    setExternalError(
      'Regular price must be in range of Min Price and Max Price',
    );
    return false;
  }
};
export const RegularPriceValidationMessageProvider = (key?: string) => {
  return `${key ?? ''} must be in range of Min Price and Max Price`;
};
export const isValidSubmit = (
  typeOfAsset: string,
  setExternalError: React.Dispatch<React.SetStateAction<string>>,
  bodyData?: BasePriceBodyData,
  asset?: CommissionPricing,
  assetId?: string,
): boolean => {
  const { basePrice } = bodyData || {};

  if (!asset || !basePrice || !assetId) return false;

  const url = basePriceUrl[typeOfAsset as AssestTypes];

  if (!url) return false;

  if ((!asset.maxPrice || !asset.minPrice) && assetId) {
    return true;
  }

  if (basePrice === asset.basePrice) {
    return false;
  }

  return basePriceValidation(
    basePrice,
    asset.maxPrice,
    asset.minPrice,
    setExternalError,
  );
};

export function mergeObjects<T, U>(obj1: T, obj2: U): T & U {
  const mergedObj = { ...obj1 };

  for (const key in obj1) {
    if (Object.prototype.hasOwnProperty.call(obj2, key)) {
      (mergedObj as any)[key] = (obj2 as any)[key];
    }
  }

  return mergedObj as T & U;
}

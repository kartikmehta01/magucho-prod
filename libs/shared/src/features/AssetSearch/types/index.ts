import { AssestTypes } from '@/types';

export interface AssetSearchResult {
  name: string;
  slug: string;
  assetType: AssestTypes;
  categoryName: string;
  companyName: string;
  tags: string[];
}

export interface AssetSearchReqBody {
  search: string;
  page?: number;
  limit?: number;
}

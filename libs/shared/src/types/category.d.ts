export interface ImageView {
  fileName: string;
  publicUrl: string;
  isPrimary: boolean;
  groupTag: string;
}

export type CategoryItem = {
  name: string;
  slug: string;
  shortDescription: string;
  description: string;
  displayPriority: number;
  popularityIndex: number;
  enabled: boolean;
  images: CategoryUpload[];
};

export interface CategoryItemWithId extends CategoryItem {
  id: string;
  isEnabled?: boolean;
  enabled?: boolean;
}

export type EditCatRespType = {
  name: string;
  slug: string;
  description: string;
  shortDescription: string;
  images: CategoryUpload[];
};

export enum CategorySortType {
  POPULARITY = 'POPULARITY',
  NAME_ASCENDING = 'NAME_ASCENDING',
  NAME_DESCENDING = 'NAME_DESCENDING',
}

export interface CategoryUpload extends Updateble {
  basePath: string;
  fileName: string;
  publicUrl: string;
  isPrimary: boolean;
  actionType: ActionType;
  groupTag: string;
  id?: string;
  preview?: string;
}

export type CategoryReqType = {
  name: string;
  shortDescription: string;
  description: string;
  displayPriority: number;
  categoryImages: CategoryUpload[];
  id?: string;
};

export enum UploadCategory {
  PROFILE_IMAGE = 'PROFILE_IMAGE',
  COMPANY_LOGO = 'COMPANY_LOGO',
  COMPANY_SIGNATURE = 'COMPANY_SIGNATURE',
  ASSET_IMAGE = 'ASSET_IMAGE',
  ASSET_DOCS = 'ASSET_DOCS',
  CERTIFICATE_LOGO = 'CERTIFICATE_LOGO',
  CATEGORY_IMAGE = 'CATEGORY_IMAGE',
  HERO_SECTION_IMAGE = 'HERO_SECTION_IMAGE',
  CUSTOMER_FEEDBACK = 'CUSTOMER_FEEDBACK',
}
export enum OperationType {
  GET_OBJECT = 'getObject',
  PUT_OBJECT = 'putObject',
  DELETE_OBJECT = 'deleteObject',
}

export interface IGetS3AssetURLResponse {
  assetURL: string;
}

export interface IGetS3AssetURLRequestBody {
  uploadCategory?: UploadCategory;
  fileName: string;
  basePath?: string;
  operationType: OperationType;
}

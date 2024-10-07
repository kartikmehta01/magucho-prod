export * from './modal.d';
export * from './file.d';
export * from './abstract.d';
export * from './location.d';
export * from './image.d';
export * from './user.d';
export * from './error.d';
export * from './pagination.d';
export * from './response.d';
export * from './asset.d';
export * from './form.d';
export * from './category.d';
export * from './table.d';
export * from './admin.d';
export * from './vendor.d';
export * from './request.d';
export * from './awsAssetUpload.d';

declare global {
  interface JSX {
    Element: React.ReactElement<any, any>;
  }
}

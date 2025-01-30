'use client';

import { OperationType, UploadCategory } from '@/types';

import { getS3AssetuploadURL } from '@/service/awsUploadAxios';

interface useFileUploadProps {
  file: File;
  fileName: string;
  contentType: string;
  uploadCategory?: UploadCategory;
}

interface useImageUploadProps {
  base64: string;
  fileName: string;
  contentType: string;
  uploadCategory?: UploadCategory;
}
interface IUploadBase64FileToS3BucketResponse {
  preview: string;
  original: string | URL;
}

export const useFileUpload = () => {
  const uploadBase64FileToS3Bucket = async ({
    base64,
    fileName,
    contentType,
    uploadCategory,
  }: useImageUploadProps): Promise<IUploadBase64FileToS3BucketResponse> => {
    uploadCategory = uploadCategory ?? UploadCategory.PROFILE_IMAGE;
    const getPreSingedUrl: any = await getS3AssetuploadURL({
      uploadCategory,
      fileName,
      operationType: OperationType.PUT_OBJECT,
    });
    const preSingedUrl = getPreSingedUrl.data;

    const buf = Buffer.from(
      base64.replace(/^data:image\/\w+;base64,/, ''),
      'base64',
    );
    await fetch(preSingedUrl, {
      method: 'PUT',
      headers: {
        'Content-Type': contentType ?? 'image/*',
      },
      body: buf,
    });
    const previewBlob = await fetch(base64);
    const blob = await previewBlob.blob();
    const preview = URL.createObjectURL(blob);
    const url = new URL(preSingedUrl);
    if (url.host === process.env.NEXT_PUBLIC_ASSET_PUBLIC_BUCKET_HOST) {
      const imageUrlToShare =
        process.env.NEXT_PUBLIC_ASSET_BASE_URL + url.pathname;
      return {
        preview: preview,
        original: imageUrlToShare,
      };
    }
    return {
      preview: preview,
      original: url,
    };
  };

  const uploadFileToS3Bucket = async ({
    file,
    fileName,
    contentType,
    uploadCategory,
  }: useFileUploadProps) => {
    uploadCategory = uploadCategory ?? UploadCategory.PROFILE_IMAGE;
    if (file) {
      const getPreSingedUrl: any = await getS3AssetuploadURL({
        uploadCategory,
        fileName,
        operationType: OperationType.PUT_OBJECT,
      });
      const preSingedUrl = getPreSingedUrl.data;
      const url = new URL(preSingedUrl);
      await fetch(preSingedUrl, {
        method: 'PUT',
        headers: {
          'Content-Type': contentType ?? 'image/*',
        },
        body: file,
      });
      return new Promise((resolve) => {
        if (url.host === process.env.NEXT_PUBLIC_ASSET_PUBLIC_BUCKET_HOST) {
          resolve(process.env.NEXT_PUBLIC_ASSET_BASE_URL + url.pathname);
        } else {
          resolve(url.origin + url.pathname);
        }
      });
    }
   
    return;
  };

  const uploadAudioToS3Bucket = async ({
    file,
    fileName,
    contentType,
    uploadCategory,
  }: useFileUploadProps) => {
    uploadCategory = uploadCategory ?? UploadCategory.CUSTOMER_FEEDBACK;
    if (file) {
      const getPreSingedUrl: any = await getS3AssetuploadURL({
        uploadCategory,
        fileName,
        operationType: OperationType.PUT_OBJECT,
      });
      const preSingedUrl = getPreSingedUrl.data;
      const url = new URL(preSingedUrl);
      
      await fetch(preSingedUrl, {
        method: 'PUT',
        headers: {
          'Content-Type': contentType ?? 'audio/mpeg',
        },
        body: file,
      });

      const finalUrl = url.host === process.env.NEXT_PUBLIC_ASSET_PUBLIC_BUCKET_HOST
        ? process.env.NEXT_PUBLIC_ASSET_BASE_URL + url.pathname
        : url.origin + url.pathname;
        
      return finalUrl;
    }
    return undefined;
  };
  return { uploadBase64FileToS3Bucket, uploadFileToS3Bucket, uploadAudioToS3Bucket };
};

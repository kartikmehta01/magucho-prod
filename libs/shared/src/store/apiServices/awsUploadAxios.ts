import { APIS_ENDPOINTS } from '../../constants/endpoints';
import { IGetS3AssetURLRequestBody } from '@/types';
import { request } from './api';

export function getS3AssetuploadURL(requestBody: IGetS3AssetURLRequestBody) {
  return request('POST', APIS_ENDPOINTS.aws.getAssetUrl, requestBody, {});
}

export function uploadAudioToS3Bucket(requestBody: IGetS3AssetURLRequestBody) {
  return request('POST', APIS_ENDPOINTS.aws.getAssetUrl, requestBody, {});
}
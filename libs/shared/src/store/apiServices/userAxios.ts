import { APIS_ENDPOINTS } from '../../constants/endpoints';
import { request } from './api';

export function getCurrentUser() {
  return request('GET', APIS_ENDPOINTS.currentUserProfile, {}, {});
}

import { APIS_ENDPOINTS } from '@/constants';

export enum RequestsManagementAction {
  APPROVE = 'approve',
  DENY = 'deny',
  VIEW_HISTORY = 'view_history',
  NONE = 'none',
}
export interface ReferralHistoryItem {
  id: string;
  createdAt: Date;
  createdById: string;
  referralId: string;
  assetType: string;
  status: string;
  action: string;
  requestStatus: string;
  fullName: string;
  email: string;
}

export enum ApprovedManagementAction {
  VIEW = 'view',
  NONE = 'none',
  VIEW_HISTORY = 'view_history',
}

export enum WhitelistedManagementAction {
  DELETE = 'DELETE',
  NONE = 'none',
  VIEW_HISTORY = 'view_history',
}

export const ReferralRaiseRequestUrl: { [key: string]: string } = {
  product: APIS_ENDPOINTS.raiseReferral.product,
  experience: APIS_ENDPOINTS.raiseReferral.experience,
  training: APIS_ENDPOINTS.raiseReferral.training,
};

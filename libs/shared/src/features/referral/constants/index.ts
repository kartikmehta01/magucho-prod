import { ReferralSourceType } from '@/types';

export const REFERRAL_ACTION_CONTENT = {
  APPROVE: {
    title: 'Approve the request',
    content: 'Are you sure you want to approve changes?',
  },
  DENY: {
    title: 'Deny the request',
    content: 'Are you sure you want to deny the request?',
  },
  REMOVE: {
    title: 'Remove from whitelist',
    content: 'Are you sure you want to remove?',
  },
};

export const sourceLabels = {
  REFERRAL: 'Referral',
  WEBSITE: 'Self Request',
  WHITELIST: 'Whitelist',
};

export const sourceFilterOptions = [
  {
    label: 'All',
    value: '',
  },
  {
    label: sourceLabels[ReferralSourceType.REFERRAL],
    value: ReferralSourceType.REFERRAL,
  },
  {
    label: sourceLabels[ReferralSourceType.WEBSITE],
    value: ReferralSourceType.WEBSITE,
  },
];

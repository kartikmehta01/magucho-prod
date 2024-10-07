import { ConciergeRequestStatus } from '../types';
import { OptionsProps } from '@/elements/Select';
import { TableActionDescriptor } from '@/components/Table/ActionRenderers';

export const ConciergestatusOptions: OptionsProps[] = [
  { label: 'Select Status', value: '' },
  { label: 'Created', value: ConciergeRequestStatus.CREATED },
  { label: 'Pending', value: ConciergeRequestStatus.PENDING },
  { label: 'In Review', value: ConciergeRequestStatus.IN_REVIEW },
  {
    label: 'Closed',
    value: ConciergeRequestStatus.CLOSED,
  },
];
export const conciergeStatusUpdateMapping: Record<
  ConciergeRequestStatus,
  OptionsProps[]
> = {
  CREATED: [{ label: 'Pending', value: ConciergeRequestStatus.PENDING }],
  PENDING: [
    { label: 'In Review', value: ConciergeRequestStatus.IN_REVIEW },
    {
      label: 'Closed',
      value: ConciergeRequestStatus.CLOSED,
    },
  ],
  IN_REVIEW: [
    { label: 'Pending', value: ConciergeRequestStatus.PENDING },
    {
      label: 'Closed',
      value: ConciergeRequestStatus.CLOSED,
    },
  ],
  CLOSED: [],
};
export const ConciergeStatusColors: {
  [key in ConciergeRequestStatus]: TableActionDescriptor;
} = {
  CREATED: { color: '#FFFFFF', backgroundColor: '#000000', label: 'Created' },
  PENDING: { color: '#FFFFFF', backgroundColor: '#6495ED', label: 'Pending' },
  IN_REVIEW: {
    color: '#FFFFFF',
    backgroundColor: '#32CD32',
    label: 'In Review',
  },
  CLOSED: { color: '#FFFFFF', backgroundColor: '#8B0000', label: 'Closed' },
};
export const ConciergeRequestWhatsappmessage = `Hello Magucho Team,

I hope you're well! I recently submitted a concierge request through your website and wanted to ensure it reached you smoothly. I'm excited about your assistance and expertise in fulfilling my request. If there are any additional details needed from my end, please let me know.
`;
export const ConciergeMessages = {
  MODAL_MESSAGE: 'Reference number is :requestNumber',
  VERIFY_PHONE:
    "To verify your phone number, please click the 'Verify' button above and follow the instructions.",
};
export const WhatsappLink = `https://api.whatsapp.com/send?phone=917428595354`;
const commonFiltersUserTable = [
  { label: 'Yes', value: 'true' },
  { label: 'No', value: 'false' },
];
export const USER_TABLE_FILTER_OPTIONS = {
  IS_VENDOR: [{ label: 'Filter Vendor', value: '' }, ...commonFiltersUserTable],
  IS_EMAIL_VERIFIED: [
    { label: 'Email verified', value: '' },
    ...commonFiltersUserTable,
  ],
  IS_PHONE_VERIFIED: [
    { label: 'Phone verified', value: '' },
    ...commonFiltersUserTable,
  ],
  IS_SETTLED: [{ label: 'Is Settled', value: '' }, ...commonFiltersUserTable],
  IS_GST_VERIFIED: [
    { label: 'GST Available', value: '' },
    { label: 'Available', value: 'true' },
    { label: 'Not Available', value: 'false' },
  ],
};

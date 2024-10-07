import {
  DocumentType,
  DocumentsData,
} from '@/features/vendor/ProfileInfo/types';

export const DataFormatter = (data: DocumentsData[]): DocumentType[] => {
  return data?.reduce((acc, item) => {
    acc.push({ ...item?.item });
    return acc;
  }, [] as DocumentType[]);
};
export const verificationDocs = [
  { label: 'Select the Verification Type', value: '' },
  { label: 'Identity Verification', value: 'identity' },
  { label: 'Address Verification', value: 'address' },
];

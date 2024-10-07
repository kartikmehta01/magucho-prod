export interface BankListingItem {
  id: string;
  bankName: string;
  accountNumber: string;
  ifscCode: string;
  accountHolder: string;
  isPrimary: boolean;
  accountType: BankAccountType;
}

export interface BankAccountBody {
  id?: string;
  bankName: string;
  accountNumber: string;
  ifscCode: string;
  accountHolder: string;
  isPrimary: boolean;
  accountType: BankAccountType;
}

export interface VerifyBankAccountBody {
  accountNumber: string;
  ifscCode: string;
  accountHolderName: string;
}

export enum BankListingActionManagment {
  NONE = 'NONE',
  EDIT = 'EDIT',
  DELETE = 'DELETE',
}

export enum BankAccountType {
  CURRENT = 'CURRENT',
  SAVINGS = 'SAVINGS',
}

export const BankAccountOptions = [
  {
    label: 'Select Account Type',
    value: '',
  },
  {
    label: 'CURRENT',
    value: 'CURRENT',
  },
  {
    label: 'SAVINGS',
    value: 'SAVINGS',
  },
];

import { BasicImageData, Identifiable, ImageUpload } from '@/types';

export enum VendorStatusBaseActions {
  ACTIVE = 'true',
  INACTIVE = 'false',
}

export enum StatusManagementActionVendor {
  NONE = 'NONE',
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
}
export enum TransactionsTabEnum {
  ALL_TRANSACTIONS = 'ALL_TRANSACTIONS',
  CREATE_PAYOUTS = 'CREATE_PAYOUTS',
  PAYOUTS = 'PAYOUTS',
}

export enum UserStatusBaseAction {
  ACTIVE = 'true',
  IN_ACTIVE = 'false',
}
export enum ConciergeManagementAction {
  NONE = 'NONE',
  VIEW = 'VIEW',
  UPDATE = 'UPDATE',
}

export enum ConciergeRequestStatus {
  CREATED = 'CREATED',
  PENDING = 'PENDING',
  IN_REVIEW = 'IN_REVIEW',
  CLOSED = 'CLOSED',
}

export interface ConciergeHistoryItem {
  id: string;
  createdAt: string;
  createdById: string | null;
  conciergeRequestId: string;
  status: string;
  remarks: string;
}
export interface ConciergeItem extends Identifiable {
  email: string;
  name: string;
  contactNumber: string;
  status: ConciergeRequestStatus;
  createdOn: Date;
  updatedOn: Date;
  requestId: string;
  requestNumber?: string;
  createdAt?: string;
  updatedAt?: string;
  countryCode?: string;
}
export interface ConciergeRequest {
  verificationId: string;
  email: string;
  name: string;
  countryCode: string;
  contactNumber: string;
  subject: string;
  query: string;
  status?: string;
  remarks?: string;
  xRecaptchaToken?: string;
}
export interface IupdateConciergesStatus {
  id: string;
  status: string;
  remarks: string;
  notifyUser: boolean;
}
export enum StatusManagementActionUser {
  NONE = 'NONE',
  ENABLE = 'ACTIVE',
  DISABLE = 'INACTIVE',
}
export enum RequestManagementStatus {
  NEW = 'NEW',
  IN_PROCESS = 'IN_PROCESS',
  INVITE_READY = 'INVITE_READY',
  INVITED = 'INVITED',
  INVITE_ACCEPTED = 'INVITE_ACCEPTED',
  SUBMITTED = 'SUBMITTED',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
}

export enum RequestManagementAction {
  NONE = 'NONE',
  PROCESS_REQUEST = 'PROCESS_REQUEST',
  RESEND_INVITE = 'RE_INVITED',
  SEND_INVITE = 'INVITED',
  VIEW_FORM = 'VIEW_FORM',
  VIEW_DETAILS = 'VIEW_DETAILS',
  DENY_REQUEST = 'REJECTED',
  APPROVE_REQUEST = 'APPROVED',
}
export enum VendorManagementAction {
  NONE = 'NONE',
  VIEW = 'VIEW',
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
}
export enum UserManagementAction {
  NONE = 'NONE',
  DISABLE = 'DISABLE',
  ENABLE = 'ENABLE',
  VIEW = 'VIEW',
}
export enum PayoutStatusType {
  DRAFT = 'DRAFT',
  PROCESSED = 'PROCESSED',
}
export interface PaymentDetails extends Identifiable {
  bookingIds: string[];
  refundIds: string[];
  companyId: string;
  companyBankAccountId: string;
  accountNumber: string;
  ifscCode: string;
  totalAmount: number;
  status: string;
  paymentRemarks: string;
  paymentMode: string;
}
export interface PaymentStatusUpdateBody extends Identifiable {
  status: string;
  paymentRemarks: string;
  paymentMode: string;
}
export interface PaymentDetailsBody {
  bookingIds: string[];
  refundIds: string[];
  companyId: string;
  companyBankAccountId: string;
  accountNumber: string;
  ifscCode: string;
}

export interface Row {
  id: string;
  type: string;
}
export enum TransactionsType {
  BOOKINGS = 'Booking',
  REFUNDS = 'Refund',
}
export interface ContextType {
  allRows: Row[];
  totalLength: number;
  handleAddAll: (data: Row[]) => void;
  handleDeleteAll: () => void;
  handleDelete: (rowId: string, rowType: string) => void;
  handleAdd: (row: Row) => void;
  handleLength: (length: number) => void;
}
export enum PaymentType {
  NET_BANKING = 'NET_BANKING',
  NEFT = 'NEFT',
  UPI = 'UPI',
  OTHER = 'OTHER',
}
export interface PayoutSummaryType {
  accountHolder: string;
  accountNumber: string;
  accountType: string;
  bankName: string;
  ifscCode: string;
  paymentRemarks?: string;
  isPrimary: boolean;
}
export interface AllTransactionItem {
  id: string;
  transactionType: string;
  description: string;
  companyId: string | null;
  payoutId: string | null;
  bookingNumber?: string;
  billingFirstName: string;
  billingLastName: string;
  netCommission: number | null;
  dueAmount: number;
  netPgFee: number | null;
  total: number;
  grossTotal: number;
  invoiceDate: string;
  isSettled: boolean;
  createdAt: string;
  userFullName: string;
  availableOn: string;
  platformDue: ITransactionDue[];
  vendorDue: ITransactionDue[];
}
export interface ITransactionDue {
  id: string;
  rate: number;
  type: string;
  amount: number;
  billerId: string;
  bookingId: string;
  description: string;
}
export interface AdditionalDataPayoutdetails {
  transactionType: string;
  totalCount: number;
  totalAmount: number;
  totalNetCommission: number | null;
  totalTaxAmount: number;
  deductionsBeforeTds: number;
  dueAmount: number;
}
export interface PayoutSummaryProps {
  transactionData: TransactionViewItem[];
  additionalData: AdditionalDataPayoutdetails[];
  isFromCreate?: boolean;
  netPay?: number;
  tds?: number;
}
export interface IPayoutDetails {
  companyId: string;
  companyBankAccountId: string;
  accountNumber: string;
  ifscCode: string;
  status: string;
  paymentRemarks: string;
  paymentMode: string;
  id: string;
  payoutNumber: string;
  createdAt: string;
  updatedAt: string;
  totalAmount: number;
  tds: number;
  companyName: string;
  bankName: string;
  accountHolder: string;
  accountType: string;
  isPrimary: boolean;
  invoiceNumber: string;
  invoiceBasePath: string;
  invoiceFileName: string;
  transactions: TransactionViewItem[];
}
export interface TransactionViewItem extends AllTransactionItem {
  id: string;
  transactionType: string;
  finalisedAt: string;
  subTotal: number;
  totalTaxAmount?: number;
  vendorTaxCollection?: number;
  netTaxes?: number;
  description: string;
  companyId: string | null;
  netCommission: number | null;
  netPgFee: number | null;
  grossTotal: number;
  dueAmount: number;
  bookingNumber?: string;
  deductionsBeforeTds?: string;
}
export enum PayoutsManagementActions {
  VIEW = 'VIEW_DETAILS',
  NONE = 'NONE',
}

export interface PayoutInfoItem {
  payoutNumber: string;
  companyId: string;
  companyName: string;
  companyBankAccountId: string;
  accountNumber: string;
  ifscCode: string;
  totalAmount: number;
  status: string;
  paymentRemarks: string | null;
  paymentMode: string | null;
  id: string;
  createdAt: string;
  updatedAt: string;
}
export interface VendorListingItem {
  id: string;
  slug: string;
  name: string;
  status?: string;
  email: string;
  countryCode?: string | null;
  contactNumber?: string;
  displayName: string;
  website: string | null;
  businessIndustry: string;
  organizationType?: string;
  isActive: boolean;
  logo: Record<string, unknown>;
}

export interface RequestListingItem {
  id: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  email: string;
  name: string;
  organizationType: string;
  countryCode: string | null;
  contactNumber: string | null;
  description: string;
  website: string | null;
  businessIndustry: string;
  status: string;
  companyId: string | null;
  vendorId: string | null;
}
export interface UserListingItem {
  id: string;
  email: string;
  isEmailVerified: boolean;
  isPhoneVerified: boolean;
  fullName: string;
  phoneNumber: string;
  profilePic?: string;
  joiningDate: string;
  isActive: boolean;
  isVendor: boolean;
  userRoles?: string[]; // You might change this to a specific type if userRoles have predefined types
}

export enum CategoryManagementAction {
  EDIT = 'EDIT',
  ADD = 'ADD',
  DELETE = 'DELETE',
  ENABLE = 'ENABLE',
  DISABLE = 'DISABLE',
  NONE = 'NONE',
}

export enum FaqManagementAction {
  EDIT = 'EDIT',
  DELETE = 'DELETE',
  NONE = 'NONE',
}

export enum HeroSectionManagementAction {
  EDIT = 'EDIT',
  CREATE = 'CREATE',
  DELETE = 'DELETE',
  NONE = 'NONE',
}
export enum CatOfFaqManagementAction {
  EDIT = 'EDIT',
  DELETE = 'DELETE',
  NONE = 'NONE',
}

export enum LocationManagementAction {
  EDIT = 'EDIT',
  DELETE = 'DELETE',
  NONE = 'NONE',
}

export type FaqType = {
  id: string;
  title: string;
  description: string;
  category: string;
};

export type FaqCategory = {
  id: string;
  name: string;
};
export interface HeroSectionItemFileType extends BasicImageData {
  alt: string;
}
export interface HeroSectionItemBody {
  id?: string;
  title: string;
  shortDescription: string;
  buttonText: string;
  buttonLink: string;
  isActive: boolean;
  leftImage: HeroSectionItemFileType;
  rightImage: HeroSectionItemFileType;
}

export interface HeroSectionItem extends Identifiable {
  title: string;
  shortDescription: string;
  buttonText: string;
  buttonLink: string;
  isActive: boolean;
  leftImage: HeroSectionItemFileType;
  rightImage: HeroSectionItemFileType;
}

export interface DownloadReportBody {
  companyId?: string;
  startDate: string;
  endDate: string;
}

export enum HeroSectionStatusBaseActions {
  Yes = 'true',
  No = 'false',
}

import * as Yup from 'yup';

import { APIS_ENDPOINTS, VENDOR_ENDPOINTS } from 'constants/endpoints';
import {
  AdditionalDataPayoutdetails,
  TransactionViewItem,
  TransactionsType,
} from '@/features/admin/types';
import {
  AllSortFilters,
  AssetStatusLabels,
  totalTimeInHours,
} from '../../constants/static';
import {
  AssestTypes,
  AssetFilter,
  AssetInfoSection,
  BaseFilter,
  ColumnDefinition,
  Identifiable,
  ReferralFilters,
  StatusManagementAction,
} from '@/types';
import { ImageGroups, ImageUpload, StaticImport } from '@/types';
import { MinMaxResult, PolicyDetail } from '@/features/vendor/types';
import { SLIDE1, SLIDE2, SLIDE3, SLIDE4, SLIDE5 } from '@/assets/images';
import { deleteAppCookie, getAppCookie, setAppCookies } from './session.helper';
import moment, { Moment } from 'moment';

import { AuthJWT } from '@/features/authentication/types';
import { Availability } from '@/features/AssetDetails/types';
import { ICustomDates } from '@/features/ui_v2/Schedule/types';
import { NUMBER } from 'constants/number';
import { OptionsProps } from '@/elements/Select';
import { TableActionDescriptor } from '@/components/Table/ActionRenderers';
import sanitizeHtml from 'sanitize-html';
import { showToast } from './toast';
import { tagsDummyData } from 'constants/dummyData';

export function TofixedTheNumber(num: string, fixedSize?: number) {
  return Number.parseFloat(num).toFixed(fixedSize ?? 2);
}
export const rateToPercentage = (rate: number) => {
  const percentage = Number(rate) * 100;
  return percentage?.toFixed(2);
};
const excludeTooltipColumns: string[] = ['isTime'];
export function checkInclude<T extends Identifiable>(
  column: ColumnDefinition<T>,
) {
  const columnKeys = new Set(Object.keys(column));
  for (const excludedColumn of excludeTooltipColumns) {
    if (columnKeys.has(excludedColumn)) {
      return true;
    }
  }
  return false;
}

export function convertTime24ToISO(time24: any) {
  // Parse the time string using moment.js
  const time = moment(time24, 'HH:mm');

  // Check if the time is valid
  if (!time.isValid()) {
    return time24;
  }

  // Format the time in ISO 8601 format with UTC offset
  const isoTime = time.format('HH:mm:ssZ');

  return isoTime;
}

interface checkRegularPriceValidationProps {
  minPrice: number;
  maxPrice: number;
  regularPrice: number;
}
export const checkRegularPriceValidation = ({
  minPrice,
  maxPrice,
  regularPrice,
}: checkRegularPriceValidationProps) => {
  if (regularPrice >= minPrice && regularPrice <= maxPrice) {
    return true;
  }
  return false;
};
export const handleDownload = async (
  Preurl: string,
  fileName: string,
  setIsLoading?: (val?: boolean) => void,
) => {
  try {
    const response = await fetch(Preurl);
    const blob = await response.blob();
    const url = window.URL.createObjectURL(new Blob([blob]));
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName || 'downloaded-file';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
    if (setIsLoading) setIsLoading(false);
  } catch (error) {
    console.error('Error fetching the file:', error);
    if (setIsLoading) setIsLoading(false);
  }
};
export function CalculateTDS(amount: number) {
  const TDSAmount = (amount * 0.1) / 100;
  return TDSAmount
    ? Number(TDSAmount.toFixed(2)) < 0
      ? 0
      : Number(TDSAmount.toFixed(2))
    : 0;
}
export function CalculateNetAmount(total: number, tdsAmount: number) {
  const netAmount = total - tdsAmount;
  return netAmount ? netAmount?.toFixed(2) : 0;
}
export function calculateTotalOfPayouts(
  payoutData: TransactionViewItem[] | AdditionalDataPayoutdetails[],
  refundKey?: string,
  bookingKey?: string,
): number {
  const refundTotal = Number(
    TofixedTheNumber(
      `${getTotalByKey({
        array: payoutData,
        key: refundKey ?? 'total',
        type: TransactionsType.REFUNDS,
      })}`,
    ),
  );
  const chargeTotal = Number(
    TofixedTheNumber(
      `${getTotalByKey({
        array: payoutData,
        key: bookingKey ?? 'total',
        type: TransactionsType.BOOKINGS,
      })}`,
    ),
  );
  return Number((refundTotal + chargeTotal).toFixed(2));
}
export const ordinal_suffix_of = (i: number) => {
  const j = i % 10;
  const k = i % 100;
  if (j === 1 && k !== 11) {
    return i + 'st';
  }
  if (j === 2 && k !== 12) {
    return i + 'nd';
  }
  if (j === 3 && k !== 13) {
    return i + 'rd';
  }
  return i + 'th';
};
export const assetDetailStatusValidater = (
  status: StatusManagementAction | string,
) => {
  if (
    status === StatusManagementAction.UNLISTED ||
    status === StatusManagementAction.APPROVED ||
    status === StatusManagementAction.EXPIRED
  ) {
    return true;
  }
  return false;
};
export const StatusValidator = (status?: string) => {
  if (
    status === StatusManagementAction.DRAFT ||
    status === StatusManagementAction.REVIEW_REQUESTED ||
    status === StatusManagementAction.APPROVED ||
    status === StatusManagementAction.PENDING ||
    status === StatusManagementAction.UNLISTED ||
    status === StatusManagementAction.EXPIRED
  ) {
    return true;
  } else {
    return false;
  }
};
export function filterEditableFields<T>(
  editableFields: string[],
  newJsonBodyData: T,
): Partial<T> {
  const filteredData: Partial<T> = {};
  if (newJsonBodyData)
    Object.keys(newJsonBodyData)?.forEach((key) => {
      if (editableFields?.includes(key)) {
        filteredData[key as keyof T] = newJsonBodyData[key as keyof T];
      }
    });
  return filteredData;
}

export const HTMLSanitizer = (
  html: string,
  options: sanitizeHtml.IOptions = {},
) => {
  const defaultOptions = {
    allowedTags: [],
  };
  const opts = { ...defaultOptions, ...options };
  return sanitizeHtml(html, opts);
};

export const StatusValidatorInfo = (status?: string) => {
  if (
    status === StatusManagementAction.UNLISTED ||
    status === StatusManagementAction.APPROVED ||
    status === StatusManagementAction.PUBLISHED ||
    status === StatusManagementAction.EXPIRED
  ) {
    return true;
  } else {
    return false;
  }
};
export interface KeyValueObject {
  [key: string]: any;
}
export function getTotalByKey({
  array,
  key,
  type,
  returnLength = false,
}: {
  array: KeyValueObject[];
  key: string;
  type: string;
  returnLength?: boolean;
}): number {
  let totalLength = 0;
  let total = array?.reduce((total, obj) => {
    if (obj.transactionType === type) {
      totalLength += 1;
      total = Number(total) + Number(obj[key] || 0);
    }
    return returnLength ? totalLength : total;
  }, 0);
  return Number(total.toFixed(2)) ?? 0;
}
export function getFilteredHeaders<T extends Identifiable>({
  headers,
  filterKey,
}: {
  headers: ReadonlyArray<ColumnDefinition<T>>;
  filterKey: string[];
}): ReadonlyArray<ColumnDefinition<T>> {
  if (headers.length) {
    const filteredData = headers?.filter(
      (item: ColumnDefinition<T>) => !filterKey.includes(item.name as string),
    );
    return filteredData?.length ? filteredData : headers;
  } else {
    return headers;
  }
}
export function subtractTimeFromToday(
  numOfMonths: number,
  unit?: any | string,
): string {
  return moment()
    .subtract(numOfMonths ?? 1, unit ?? 'month')
    .format('YYYY-MM-DD');
}

export const getPreviousMonthCurrentYear = (): string => {
  const currentDate = moment();

  // Subtract 1 month to get the previous month
  const previousMonthDate = currentDate.clone().subtract(1, 'month');

  // Extract year and month from previous month date
  let previousYear = previousMonthDate.format('YYYY');
  let previousMonth = previousMonthDate.format('MM');

  // If the current month is January, adjust the year and month
  if (currentDate.month() === 0) {
    previousYear = previousMonthDate.subtract(1, 'year').format('YYYY');
    previousMonth = '12'; // December
  }

  // Return the previous month's date in the desired format
  return `${previousYear}-${previousMonth}`;
};
export const getDayOfMonth = ({
  dateString,
  startOfMonth,
}: {
  dateString: string;
  startOfMonth: boolean;
}): string => {
  const date = moment(dateString);
  return startOfMonth
    ? date.startOf('month').format('DD-MM-YYYY')
    : date.endOf('month').format('DD-MM-YYYY');
};
export function convertArrayToKeyValueFormat<T extends KeyValueObject>({
  array,
  labelKey,
  valueKey,
}: {
  array: T[];
  labelKey: keyof T;
  valueKey: keyof T;
}): { label: any; value: any }[] {
  return array
    ? array?.map((item) => ({
        label: item?.isPrimary
          ? item[labelKey] + ' ' + '(Primary)'
          : item[labelKey],
        value: item[valueKey],
      }))
    : [];
}

export const getDefaultStatus = (): TableActionDescriptor => {
  return {
    label: 'Unknown Status',
    color: '#FFFFFF',
    backgroundColor: '#000000',
  };
};
export function formatTime(seconds: number) {
  if (typeof seconds !== 'number' || seconds < 0) {
    return '0';
  }

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  const formattedTime = `${String(minutes).padStart(2, '0')}:${String(
    remainingSeconds,
  ).padStart(2, '0')}`;
  return formattedTime;
}
export const getStatusLabel = <T extends string | number | symbol>(
  statusLabels: { [key in T]: TableActionDescriptor },
  status: T,
): TableActionDescriptor => {
  return statusLabels[status] || getDefaultStatus();
};

export const getAverageRating = (ratingSum: number, ratingCount: number) => {
  const avgRating = ratingSum / ratingCount;
  return avgRating?.toFixed(2);
};
export function calculateAmountFromPercentage({
  percentage,
  total,
}: {
  percentage: number;
  total: number;
}) {
  // Ensure both percentage and total are numbers
  if (typeof percentage !== 'number' || typeof total !== 'number') {
    return 0;
  }

  // Ensure total is not zero to avoid division by zero
  if (total === 0) {
    return 0;
  }

  // Calculate the amount
  const amount = (percentage / 100) * total;

  return amount.toFixed(2);
}
export function findTruthy(obj: Record<string, any>): Record<string, any> {
  const truthyValues: Record<string, any> = {};
  for (const key in obj) {
    if (obj[key]) {
      truthyValues[key] = obj[key];
    }
  }
  return truthyValues;
}
export function checkInvoiceDateIsBeforeCurrentDate({
  invoiceDate,
}: {
  invoiceDate: string | ICustomDates;
}): boolean {
  const currentDate = moment();
  // Check if both dates are valid
  const invoiceDateMoment =
    typeof invoiceDate === 'string'
      ? moment(invoiceDate, 'YYYY-MM-DD')
      : moment(invoiceDate);
  if (currentDate.isValid() && invoiceDateMoment.isValid()) {
    return currentDate.isBefore(invoiceDate);
  } else {
    // If either date is invalid, return false
    return false;
  }
}
export function isSecondDateBeforeFirst({
  fistDate,
  secondDate,
}: {
  fistDate: string | ICustomDates | undefined;
  secondDate: string | ICustomDates | undefined;
}): boolean {
  const fistDateMoment = moment(fistDate, 'YYYY-MM-DD');
  const secondDateMoment = moment(secondDate, 'YYYY-MM-DD');

  // Check if both dates are valid
  if (fistDateMoment.isValid() && secondDateMoment.isValid()) {
    return fistDateMoment.isBefore(secondDateMoment);
  } else {
    // If either date is invalid, return false
    return false;
  }
}

export function findLabelByStatus<T extends string>(
  status: T,
  options: { [key in T]: TableActionDescriptor },
): TableActionDescriptor {
  if (options[status]) {
    return options[status];
  } else {
    return {
      label: status,
      color: AssetStatusLabels.DRAFT.color,
      backgroundColor: AssetStatusLabels.DRAFT.backgroundColor,
    };
  }
}
export function compareDateTimeWithCurrent({
  date,
  time,
  isBefore = false,
}: {
  date: string;
  time: string;
  isBefore: boolean;
}) {
  const dateTimeString = `${date} ${time}`;
  // Parse the given date and time string using moment
  const givenDateTime = moment(dateTimeString, 'YYYY-MM-DD HH:mm:ss');
  // Get the current date and time using moment
  const currentDateTime = moment();
  // Compare the parsed date with the current date
  if (givenDateTime.isValid()) {
    if (!isBefore && givenDateTime.isAfter(currentDateTime)) {
      return true;
    } else if (isBefore && givenDateTime.isBefore(currentDateTime)) {
      return true;
    } else {
      return false;
    }
  }
  return false;
}
export const calculateMinMaxForRow = (
  policies: PolicyDetail[],
  index: number,
): MinMaxResult => {
  // This will only work when the policies are sorted
  const result: MinMaxResult = {
    min: { value: 1, totalHours: 1 },
    max: { value: 100, totalHours: totalTimeInHours },
  };

  if (!policies || policies.length === 0) {
    return result;
  }

  const prevIndex = index - 1;
  const nextIndex = index + 1;
  const prevPolicy = policies[prevIndex];
  const nextPolicy = policies[nextIndex];
  if (index === policies.length) {
    let minTime = Infinity;
    let minPercentage = Infinity;
    let totalTime = 0;

    policies.forEach((item) => {
      const tempHours = item.days * 24 + item.hours;
      totalTime += tempHours;
      minTime = Math.min(minTime, tempHours);
      minPercentage = Math.min(minPercentage, item.value);
    });

    return {
      min: { value: 1, totalHours: 0 },
      max: { value: minPercentage - 1, totalHours: minTime - 1 },
    };
  } else if (prevPolicy && nextPolicy) {
    const prevPolicy = policies[prevIndex];
    const tempHours = prevPolicy.days * 24 + prevPolicy.hours;
    const tempValue = prevPolicy.value;

    const nextPolicy = policies[nextIndex];
    const tempHoursNext = nextPolicy.days * 24 + nextPolicy.hours;
    const tempValueNext = nextPolicy.value;
    return {
      min: { value: tempValueNext + 1, totalHours: tempHoursNext + 1 },
      max: { value: tempValue - 1, totalHours: tempHours - 1 },
    };
  } else if (nextPolicy) {
    const tempHours = nextPolicy.days * 24 + nextPolicy.hours;
    const tempValue = nextPolicy.value;

    return {
      min: { value: tempValue + 1, totalHours: tempHours + 1 },
      max: { value: 100, totalHours: totalTimeInHours },
    };
  } else if (prevPolicy) {
    const tempHours = prevPolicy.days * 24 + prevPolicy.hours;
    const tempValue = prevPolicy.value;
    return {
      min: { value: 1, totalHours: 0 },
      max: { value: tempValue - 1, totalHours: tempHours - 1 },
    };
  }

  return result;
};

export function capitalizeFirstLetter(str: string) {
  return str?.charAt(0)?.toUpperCase() + str?.slice(1) ?? '-';
}
export function formatDateToISO(dateString: string) {
  if (!dateString) {
    return null;
  }

  const [day, month, year] = dateString.split('-');
  return `${year}-${month}-${day}`;
}

export const GetFormatedDate = (
  date?: string | Date | number,
  YMDFormmat?: boolean,
): string | Date => {
  if (date) {
    const newDate = new Date(date);
    const yyyy = newDate.getFullYear();
    let mm: any = newDate.getMonth() + 1;
    let dd: any = newDate.getDate();
    if (dd < 10) dd = `0${dd}`;
    if (mm < 10) mm = `0${mm}`;
    if (YMDFormmat) {
      return yyyy + '-' + mm + '-' + dd;
    }
    return dd + '-' + mm + '-' + yyyy;
  }
  return new Date().toDateString();
};

export const getImagesArray = (imageGroup?: ImageGroups[] | ImageUpload[]) => {
  if (imageGroup?.length) {
    const images: any = [];
    imageGroup.map((one: any) => {
      images.push({
        img: one.publicUrl,
        alt: one.alt ?? one.fileName,
        groupTag: one.groupTag,
        isPrimary: one.isPrimary,
      });
      return;
    });

    images.sort((a: any, b: any) => b.isPrimary - a.isPrimary);

    return images;
  }
  return [];
};

export const getAssetThumbnailImage = (imageGroup?: ImageUpload[]) => {
  if (imageGroup?.length) {
    const images = imageGroup.find((item) => item.isPrimary)?.publicUrl;
    return images
      ? `${images}?width=100`
      : `${imageGroup[0].publicUrl}?width=100`;
  }
  return '';
};

export const returnMappedArrayTags = (array: string[]) => {
  const output = array?.map((one) => {
    const exist = tagsDummyData.find((item) => item.value === one);
    return exist?.label || one;
  });
  return output;
};

export function downloadURI(uri: string, name: string) {
  'use client';
  const link = document.createElement('a');
  link.download = name;
  link.href = uri;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function extractTimeFromDateString(dateString: string | Date): string {
  // Parse the input date string using moment
  const dateObject = moment(dateString);

  // Format the time portion
  const timePortion = dateObject.format('hh:mm A');

  return timePortion;
}
export const oneYearFromToday = moment().add(1, 'year').format('YYYY-MM-DD');
export const isValidDate = (dateString: string) => {
  const date = moment(dateString, 'YYYY-MM-DD', true);
  return date.isValid();
};
export const getNewDate = (date: string) => {
  return date ? new Date(date) : undefined;
};
export const RegexChecker = (value: string, regex: RegExp): boolean => {
  return regex.test(value);
};
export const getNthNumberSuffix = (number: number) => {
  if (number > 3 && number < 21) return `${number}th`;
  switch (number % 10) {
    case 1:
      return `${number}st`;
    case 2:
      return `${number}nd`;
    case 3:
      return `${number}rd`;
    default:
      return `${number}th`;
  }
};
export const getCurrentDate = () => moment().format('YYYY-MM-DD');
export const getCategorySlides = () => {
  return [SLIDE1, SLIDE2, SLIDE3, SLIDE4, SLIDE5];
};

export function buildUrlWithFilters(filters: AssetFilter | BaseFilter | any) {
  let url = '';
  Object.entries(filters).map(([key, value]) => {
    url = addValueToUrl(url, key, value as any);
  });
  return url;
}

function addValueToUrl(
  url: string,
  name: string,
  value?: string | number | undefined | string[] | number[],
) {
  if (value || (value === 0 && name.includes('min'))) {
    if (typeof value === 'object' && value.length > 0) {
      value = value.join(',');
    } else if (typeof value === 'object' && value.length === 0) {
      return url;
    }
    url ? (url += '&') : (url = '');
    if (typeof value === 'string') {
      url += `${name}=${encodeURIComponent(decodeURIComponent(value))}`;
    } else {
      url += `${name}=${value}`;
    }
  }
  return url;
}

export function SortByOrder(list?: AssetInfoSection[]) {
  if (!list) return [];
  if (list.length < 2) return list;
  const arrayForSort = [...list];
  return arrayForSort.sort((a, b) => a.order - b.order);
}

export function makeApiUrl(filters: { key: string; val?: any }[]): string {
  let url = '';
  filters.forEach((item, index) => {
    if (item.val && url === '') {
      url += `?${item.key}=${item.val}`;
    } else if (item.val && url) {
      url += `&${item.key}=${item.val}`;
    }
  });
  return url;
}

export function createReferralUrl(filters: ReferralFilters) {
  const list: { key: string; val?: any }[] = [];
  Object.entries(filters).map(([key, value]) => {
    list.push({ key: key, val: value });
  });
  return makeApiUrl(list);
}

export function findNameForFilterValue(filterVal: string) {
  const filterApplied = AllSortFilters.find((ele) => ele.value === filterVal);
  if (filterApplied) {
    return filterApplied?.label;
  }
}

export function countAppliedFilters(filters: AssetFilter) {
  const arr = [
    filters.categories ? filters.categories.length : 0,
    (filters.minPrice && filters.minPrice > NUMBER.ZERO) ||
    (filters.maxPrice && filters.maxPrice < NUMBER.ONE_MILLION)
      ? 1
      : 0,
    filters.startDate || filters.endDate ? 1 : 0,
    filters.tags ? filters.tags.length : 0,
    filters.vendors ? filters.vendors.length : 0,
    filters.locations ? filters.locations.length : 0,
    filters.state ? 1 : 0,
    filters.price ? 1 : 0,
  ];
  let count = 0;
  arr.forEach((ele) => {
    if (ele && ele > 0) {
      count += 1;
    }
  });
  return count;
}

export const getDefaultImage = function (
  images: ImageUpload[] | undefined,
  defaultImage: string | StaticImport,
): string | StaticImport | null {
  const SingleImageObject = images?.find((item) => item.publicUrl);

  if (SingleImageObject?.publicUrl) {
    return SingleImageObject.publicUrl;
  }

  return defaultImage;
};

export const imagesArrayGroupTag = (input: ImageUpload[]) => {
  const output = input.reduce(
    (function (hash) {
      return function (r: any, o: any) {
        if (!hash[o.groupTag]) {
          hash[o.groupTag] = [];
          r.push(hash[o.groupTag]);
        }
        hash[o.groupTag].push(o);
        return r;
      };
    })(Object.create(null)),
    [],
  );
  return output;
};

export function shortenUUID(uuid: string) {
  const firstPart = uuid.substring(0, 6);
  const lastPart = uuid.substring(uuid.length - 4);
  return `${firstPart}...${lastPart}`;
}

export function shortenPara(item: string, noOfChar: number) {
  if (item.length > noOfChar) {
    return item.slice(0, noOfChar) + '...';
  }
  return item;
}

export function calculateAvailability(
  startDate: Date | string,
  endDate: Date | string,
): Availability[] {
  const start = new Date(startDate);
  const end = new Date(endDate);

  if (isNaN(start.getTime()) || isNaN(end.getTime())) {
    return [];
  }

  const numberOfDays = Math.floor(
    (end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24),
  );

  if (numberOfDays < 0) {
    return [];
  }

  const availabilityArray: Availability[] = [];

  for (let i = 0; i <= numberOfDays; i++) {
    const currentDate = new Date(start.getTime() + i * 24 * 60 * 60 * 1000);
    const formattedDate = currentDate.toISOString().split('T')[0];

    availabilityArray.push({
      date: formattedDate,
      addOnPrice: 0,
      status: 'AVAILABLE',
    });
  }

  return availabilityArray;
}
function decodeBase64Url(base64Url: string) {
  const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');

  const paddedBase64 = base64.padEnd(
    base64.length + ((4 - (base64.length % 4)) % 4),
    '=',
  );

  return Buffer.from(paddedBase64, 'base64').toString('utf-8');
}

export function decodeToken(token: string) {
  try {
    const [headerBase64, payloadBase64, signature] = token.split('.');

    const decodedPayload = JSON.parse(decodeBase64Url(payloadBase64));

    return decodedPayload;
  } catch (error) {
    console.error('Error decoding token:', error);
    return null;
  }
}

export async function handleTokenExpiration({
  accessToken = '',
  isSetToken = true,
  isForceFullyRefreshToken = false,
  refToken = '',
}: {
  accessToken: string;
  isSetToken?: boolean;
  isForceFullyRefreshToken?: boolean;
  refToken?: string;
}) {
  let refreshToken = '';
  if (refToken) {
    refreshToken = refToken;
  } else {
    refreshToken = (await getAppCookie('authOptions:refreshToken')) as string;
  }

  const currentTime = Math.floor(Date.now() / 1000);
  if (accessToken && refreshToken) {
    if (isForceFullyRefreshToken) {
      return await refreshAccessToken(refreshToken as string, isSetToken);
    }
    const decodedAccessToken: AuthJWT = decodeToken(accessToken);
    const decodedRefreshToken: AuthJWT = decodeToken(refreshToken as string);
    if (!decodedRefreshToken || !decodedAccessToken) {
      throw new Error('New token is empty. Aborting call');
    }
    if (decodedAccessToken?.exp > currentTime) {
      return accessToken;
    } else if (
      currentTime >= decodedAccessToken.exp &&
      currentTime >= decodedRefreshToken.exp
    ) {
      throw new Error('New token is empty. Aborting call');
    } else if (currentTime >= decodedAccessToken.exp) {
      return await refreshAccessToken(refreshToken as string, isSetToken);
    }
  } else if (accessToken) {
    const decodedAccessToken: AuthJWT = decodeToken(accessToken);
    if (!decodedAccessToken) {
      throw new Error('New token is empty. Aborting call');
    }
    if (decodedAccessToken?.exp < currentTime) {
      throw new Error('Expired. Aborting call');
    }
  }
  return accessToken;
}

async function refreshAccessToken(
  refToken: string,
  isSetToken: boolean = true,
) {
  try {
    const url =
      process.env.NEXT_PUBLIC_API_BASE_URL + APIS_ENDPOINTS.refreshToken;
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        refreshToken: refToken,
      }),
    });
    const data = await response.json();
    if (isSetToken) {
      setAppCookies('authOptions:token', data?.data?.accessToken);
    }
    return data?.data?.accessToken;
  } catch (error) {
    throw new Error(`Error refreshing access token`);
  }
}
export function isBookingStartDateTodayOrAfter(startDate: string) {
  const givenDate = moment(startDate).startOf('day');
  const today = moment().startOf('day');

  return today.isSameOrAfter(givenDate);
}

export const LogoutHandler = (isTokenExpired?: boolean) => {
  deleteAppCookie('authOptions:token');
  deleteAppCookie('authOptions:companyId');
  deleteAppCookie('requestId');
  deleteAppCookie('authOptions:refreshToken');
  if (isTokenExpired) {
    showToast('Session Expired', 'error');
  }
  if (window && isTokenExpired) {
    setTimeout(() => {
      window.location.reload();
    }, 1000);
  }
};

// This Function Validates the feilds from Yup Resolver object this feild is required or not
export const hasValidationRules = (field: string, schema: any): boolean => {
  try {
    schema.validateSyncAt(field, {});
    return false;
  } catch (error) {
    if (error instanceof Yup.ValidationError) {
      return error.path === field;
    }
    return false;
  }
};

export const assetURL = {
  training: APIS_ENDPOINTS.trainingApiEndpoints.HOME,
  experience: APIS_ENDPOINTS.experienceApiEndpoints.HOME,
  product: APIS_ENDPOINTS.productApiEndpoints.HOME,
};

export const assetAppURL = {
  training: VENDOR_ENDPOINTS.ASSET_MANAGMENT.TRAINING.info,
  experience: VENDOR_ENDPOINTS.ASSET_MANAGMENT.EXPERIENCE.info,
  product: VENDOR_ENDPOINTS.ASSET_MANAGMENT.PRODUCT.info,
};

export const createAssetURL = (typeOfAsset: AssestTypes) => {
  return assetURL[typeOfAsset];
};

export const createAssetAPPURL = (typeOfAsset: AssestTypes, slug: string) => {
  return assetAppURL[typeOfAsset].replace(':slug', slug);
};

export const getFooterClassForSorts = (path: string) => {
  const array = ['/product', '/training', '/experience', '/bookings'];
  for (let i = 0; i < array.length; i++) {
    const response = path.includes(array[i]) ? 'with-filter' : '';
    if (response) {
      return response;
    }
  }
  return '';
};

export const GetOptionsFromEnum = (
  enumObject: Record<string, string>,
  defaultLabel: string,
): OptionsProps[] => {
  return [
    { label: defaultLabel, value: '' },
    ...Object.keys(enumObject).map((key) => ({
      label: key.replace('_', ' '),
      value: enumObject[key],
    })),
  ];
};
export const NumberMessageProvider = (key: string) => {
  return `${key} must be a number`;
};
export const GetDateInStringFormat = (date?: string | Date) => {
  if (date) {
    return moment(date).format('DD MMM, YYYY');
  }
  return '';
};

export const getDateInNumberFormat = (date?: string | Date): number => {
  if (date) {
    return moment(date).valueOf();
  }
  return 0;
};
export const formatDate = (momentDate: Moment) =>
  momentDate.format('D MMM, YYYY  h:mm A');

export const GetUiFormatedDate = (date?: string | Date | null) => {
  if (date) {
    return moment(date).format('DD-MM-YYYY');
  }
  return '';
};
export const GetUiFormatedDateAsset = (date?: string | Date | null) => {
  if (date) {
    return moment(date).format('YYYY-MM-DD');
  }
  return '';
};

export const GetApiFormatedDate = (
  date?: string | Date | null,
  format?: string,
) => {
  if (date) {
    return moment(date, format ?? 'DD-MM-YYYY').format('YYYY-MM-DD');
  }
  return '';
};

export const get12HourFormatedTime = (
  time?: string | Date,
  isReturnUndefined?: boolean,
) => {
  if (time) {
    return moment(time, 'HH:mm:ss').format('hh:mm A');
  }
  if (isReturnUndefined) {
    return;
  }
  return 'NA';
};
export const get24HourFormatedTime = (
  time?: string | Date,
  isReturnUndefined?: boolean,
) => {
  if (time) {
    return moment(time, 'HH:mm:ss').format('HH:mm');
  }
  if (isReturnUndefined) {
    return;
  }
  return 'NA';
};

export const getNestedErrorMessage = (errorObject: any, path: string) => {
  const keys = path.split('.');
  let currentObject = errorObject;

  for (const key of keys) {
    currentObject = currentObject[key];
    if (!currentObject) {
      break;
    }
  }

  return currentObject?.message?.toString() || '';
};

export function capitalize(str: string): string {
  return str[0].toUpperCase() + str.slice(1);
}
export function lowerLise(str: string): string {
  return str[0].toLowerCase() + str.slice(1);
}
export function snakeCaseToCapitalCase(str: string) {
  return str
    .split('_')
    .map((word) => capitalize(word))
    .join(' ');
}
export function capitalCaseToSnakeCase(str: string) {
  return str
    .split(' ')
    .map((word) => lowerLise(word))
    .join('_');
}
export function capitalCaseForLabel(str: string) {
  return str
    .split(' ')
    .map((word) => capitalize(word))
    .join(' ');
}
export function createLabelsFromValues(
  values: string[],
  format?: string,
): OptionsProps[] {
  return values.map((val) => ({
    value: format ? capitalCaseToSnakeCase(val) : val,
    label: format ? capitalCaseForLabel(val) : snakeCaseToCapitalCase(val),
  }));
}
export const ensureHttpPrefix = (url?: string) => {
  if (!url) return '#';
  if (!/^https?:\/\//i.test(url)) return 'https://' + url;
  return url;
};
export const DeleteKey = (body: any, key: string) => {
  delete body[key];
  return body;
};

export const getDifferenceOfTwoDays = (
  start: ICustomDates,
  end: ICustomDates,
): number => {
  const a = moment(start);
  const b = moment(end);
  return b.diff(a, 'days') ?? 1;
};

export const getMinimumStartDateToShowOnCalender = (
  schStart: string | Date,
) => {
  const currentDate = new Date();
  const scheduleStartDate = new Date(schStart);
  if (scheduleStartDate < currentDate) return currentDate;
  return scheduleStartDate;
};

export const removePreviewBeforeUploadCall = (imageList: any) => {
  const updatedImage = { ...imageList };
  delete updatedImage?.preview;
  return updatedImage;
};

export const getIsoFormatedCurrentDate = () => new Date().toISOString();

export const homeSliderLinkParser = (link: string) => {
  try {
    const url = new URL(link);
    return url.pathname;
  } catch (error) {
    return link;
  }
};

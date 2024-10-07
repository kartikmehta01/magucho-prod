import {
  BookingActions,
  BookingPossibleFilters,
  BookingStatus,
  BookingStatusMasterData,
  RefundRequestStatus,
  SlotPriceOptionArray,
} from '../types';
import { ColumnDefinition, PriceOptionDto } from '@/types';
import {
  DateScheduleReqBody,
  DayPriceOption,
  SlotDayStatus,
  SlotScheduleDays,
} from '@/features/AssetDetails/types';
import {
  GetDateInStringFormat,
  getFilteredHeaders,
} from 'lib/helper/functional';

import { OptionsProps } from '@/elements/Select';
import { PriceCount } from '../components/BookingButton';
import { ROLES } from '@/features/authentication/types';
import { TableActionDescriptor } from '@/components/Table/ActionRenderers';
import { bookingStatusColors } from 'constants/static';
import moment from 'moment';

export const getPriceOptionPrice = (
  priceOptions: PriceOptionDto[],
  optionSelected?: PriceOptionDto,
  options?: DayPriceOption[],
): number => {
  const option =
    options && options.find((item) => item.name === optionSelected?.name);
  if (option) {
    return option.price;
  }
  const newOption = priceOptions.find(
    (item) => item.name === optionSelected?.name,
  );
  if (newOption) {
    return newOption.price;
  }
  return 0;
};
export const getIdFromStatus = (
  data: BookingStatusMasterData[],
  status: BookingActions,
) => {
  let id;
  data?.filter((item: BookingStatusMasterData) => {
    if (item?.name === status) {
      id = item.id;
    }
  });
  return id;
};
export function getColumns(
  role: string, // Assuming role is a string
  filterKey: string[] | null | undefined, // Assuming assetId can be a string or null or undefined
  BookingTableHeadersAdmin: ReadonlyArray<ColumnDefinition<any>>,
  BookingTableHeaders: ReadonlyArray<ColumnDefinition<any>>,
): ReadonlyArray<ColumnDefinition<any>> {
  if (role === ROLES.admin && BookingTableHeadersAdmin && filterKey) {
    return getFilteredHeaders({
      headers: BookingTableHeaders,
      filterKey: filterKey,
    });
  } else if (BookingTableHeadersAdmin && role === ROLES.admin) {
    return BookingTableHeadersAdmin;
  } else if (BookingTableHeaders && filterKey) {
    return getFilteredHeaders({
      headers: BookingTableHeaders,
      filterKey: filterKey,
    });
  } else {
    return BookingTableHeaders;
  }
}

export enum RefundManagementAction {
  CANCELLATION = 'CANCELLATION',
  DISPUTE_RESOLUTION = 'DISPUTE_RESOLUTION',
  PENDING = 'PENDING',
  PROCESSED = 'PROCESSED',
  FAILED = 'FAILED',
}

export const statusBackgroundColorMap: Record<BookingStatus, string> = {
  [BookingStatus.COMPLETED]: bookingStatusColors.COMPLETED.backgroundColor,
  [BookingStatus.CANCELLED]: bookingStatusColors.CANCELLED.backgroundColor,
  [BookingStatus.PENDING]: bookingStatusColors.PENDING.backgroundColor,
  [BookingStatus.CONFIRMED]: bookingStatusColors.CONFIRMED.backgroundColor,
  [BookingStatus.DISPUTED]: bookingStatusColors.DISPUTED.backgroundColor,
  [BookingStatus.NO_SHOW]: bookingStatusColors.NO_SHOW.backgroundColor,
  [BookingStatus.FAILED]: bookingStatusColors.FAILED.backgroundColor,
  [BookingStatus.REFUNDED]: bookingStatusColors.REFUNDED.backgroundColor,
  [BookingStatus.REFUND_REQUESTED]:
    bookingStatusColors.REFUND_REQUESTED.backgroundColor,
  [BookingStatus.STARTED]: bookingStatusColors.STARTED.backgroundColor,
};

export const statusColorMap: Record<BookingStatus, string> = {
  [BookingStatus.COMPLETED]: bookingStatusColors.COMPLETED.color,
  [BookingStatus.CANCELLED]: bookingStatusColors.CANCELLED.color,
  [BookingStatus.PENDING]: bookingStatusColors.PENDING.color,
  [BookingStatus.CONFIRMED]: bookingStatusColors.CONFIRMED.color,
  [BookingStatus.DISPUTED]: bookingStatusColors.DISPUTED.color,
  [BookingStatus.NO_SHOW]: bookingStatusColors.NO_SHOW.color,
  [BookingStatus.FAILED]: bookingStatusColors.FAILED.color,
  [BookingStatus.REFUNDED]: bookingStatusColors.REFUNDED.color,
  [BookingStatus.REFUND_REQUESTED]: bookingStatusColors.REFUND_REQUESTED.color,
  [BookingStatus.STARTED]: bookingStatusColors.STARTED.color,
};
export function generatePrice(
  noOfDays: number,
  defaultValue: number,
  priceOptions: PriceOptionDto[],
  customDays?: DateScheduleReqBody[],
  optionSelected?: PriceOptionDto,
): PriceCount[] {
  let customPrice: { [key: number]: number } = {};

  if (customDays) {
    customPrice = customDays.reduce(
      (acc, day) => {
        const price = getPriceOptionPrice(
          priceOptions,
          optionSelected,
          day.priceOptions,
        );
        if (price && acc[price]) {
          acc[price] += 1;
        } else {
          acc[price] = 1;
        }
        return acc;
      },
      {} as { [key: number]: number },
    );
  }
  if (customPrice[defaultValue] && customDays) {
    customPrice[defaultValue] += noOfDays - customDays.length;
  } else {
    customPrice[defaultValue] = customDays
      ? noOfDays - customDays.length
      : noOfDays;
  }

  const result: PriceCount[] = Object.entries(customPrice).map(
    ([price, count]) => ({
      price: Number(price),
      noOfPrice: count,
    }),
  );

  return result;
}
type StatusColors = {
  [key: string]: {
    color: string;
    bgColor: string;
  };
};
export const VendorBookingActions = {
  STARTED: 'Started',
  COMPLETED: 'Completed',
};
export const RefundModalInutMessage = 'Percentage refund cannot exceed 100%';

export const BookingPaymentActionOptions = [
  { label: 'Select a resolution', value: '' },
  { label: 'Approve', value: RefundRequestStatus.ISSUE_CLOSED_WITH_REFUND },
  { label: 'Reject', value: RefundRequestStatus.ISSUE_CLOSED },
];
export function calculateDateDifference(
  startDate: string | Date,
  endDate: string | Date,
): number {
  const startMoment = moment(startDate);
  const endMoment = moment(endDate);

  // Calculate the difference in days
  const diffDays = Math.max(1, endMoment.diff(startMoment, 'days') + 1);

  return diffDays;
}

export const getTotalPrice = (price: PriceCount[]) => {
  let max = 0;
  price.map((item) => {
    max += item.noOfPrice * item.price;
  });
  return max;
};

export function updateArrayWithObject(
  x: SlotPriceOptionArray,
  optionArray?: SlotPriceOptionArray[],
): SlotPriceOptionArray[] {
  let newArray: SlotPriceOptionArray[] = [];
  if (x.quantity > 0) {
    newArray = [x];
  }

  optionArray?.map((item) => {
    if (
      (item.id && x.id && item.id === x.id) ||
      item.priceOptionId === x.priceOptionId
    ) {
      return;
    } else {
      newArray.push(item);
    }
  });

  return newArray;
}

export const generateLabel = (
  startDate: string | Date,
  endDate?: string | Date,
): string => {
  const startLabel = GetDateInStringFormat(startDate);

  if (!endDate || moment(startDate).isSame(endDate, 'day')) {
    return startLabel;
  } else {
    const endLabel = GetDateInStringFormat(endDate);
    return `${startLabel} to ${endLabel}`;
  }
};
export const statusLabels: {
  [key in BookingStatus]: TableActionDescriptor;
} = {
  [BookingStatus.REFUNDED]: {
    label: 'Refunded',
    color: statusColorMap[BookingStatus.REFUNDED],
    backgroundColor: statusBackgroundColorMap[BookingStatus.REFUNDED],
  },
  [BookingStatus.CONFIRMED]: {
    label: 'Confirmed',
    color: statusColorMap[BookingStatus.CONFIRMED],
    backgroundColor: statusBackgroundColorMap[BookingStatus.CONFIRMED],
  },
  [BookingStatus.PENDING]: {
    label: 'Pending',
    color: statusColorMap[BookingStatus.PENDING],
    backgroundColor: statusBackgroundColorMap[BookingStatus.PENDING],
  },
  [BookingStatus.COMPLETED]: {
    label: 'Completed',
    color: statusColorMap[BookingStatus.COMPLETED],
    backgroundColor: statusBackgroundColorMap[BookingStatus.COMPLETED],
  },
  [BookingStatus.CANCELLED]: {
    label: 'Cancelled',
    color: statusColorMap[BookingStatus.CANCELLED],
    backgroundColor: statusBackgroundColorMap[BookingStatus.CANCELLED],
  },
  [BookingStatus.FAILED]: {
    label: 'Failed',
    color: statusColorMap[BookingStatus.FAILED],
    backgroundColor: statusBackgroundColorMap[BookingStatus.FAILED],
  },
  [BookingStatus.DISPUTED]: {
    label: 'Disputed',
    color: statusColorMap[BookingStatus.DISPUTED],
    backgroundColor: statusBackgroundColorMap[BookingStatus.DISPUTED],
  },
  [BookingStatus.NO_SHOW]: {
    label: 'No Show',
    color: statusColorMap[BookingStatus.NO_SHOW],
    backgroundColor: statusBackgroundColorMap[BookingStatus.NO_SHOW],
  },
  [BookingStatus.STARTED]: {
    label: 'Started',
    color: statusColorMap[BookingStatus.STARTED],
    backgroundColor: statusBackgroundColorMap[BookingStatus.STARTED],
  },
  [BookingStatus.REFUND_REQUESTED]: {
    label: 'Refund Requested',
    color: statusColorMap[BookingStatus.REFUND_REQUESTED],
    backgroundColor: statusBackgroundColorMap[BookingStatus.REFUND_REQUESTED],
  },
};

export const mapSlotScheduleToOptions = (
  slotSchedule: SlotScheduleDays[],
): OptionsProps[] => {
  return slotSchedule
    ?.filter((slot) => {
      const CustomStart = moment(slot.startDate);
      const currentDate = moment();
      if (
        currentDate.isSameOrBefore(CustomStart, 'day') &&
        slot.status === SlotDayStatus.AVAILABLE
      ) {
        return true;
      }
      return false;
    })
    ?.map((slot) => ({
      label: generateLabel(slot.startDate, slot.endDate),
      value: slot.id,
    }));
};

export const get12HourTimeLabel = (
  startTime?: Date | string,
): string | undefined => {
  if (startTime) {
    const tempTime = moment(startTime, 'HH:mm:ss').format('hh:mm A');
    return tempTime;
  }
};

export const getFormattedTimeForView = (
  startTime: string | Date,
  endTime?: string | Date | null,
): string => {
  const timeFormat = 'HH:mm:ss'; // Adjusted format to match input format

  if (endTime) {
    const startMomentTime = moment(startTime, timeFormat);
    const endMomentTime = moment(endTime, timeFormat);

    if (startMomentTime.isSame(endMomentTime)) {
      return startMomentTime.format('hh:mm A');
    } else {
      return `${startMomentTime.format('hh:mm A')} to ${endMomentTime.format(
        'hh:mm A',
      )}`;
    }
  } else {
    return moment(startTime, timeFormat).format('hh:mm A');
  }
};

export const getFormattedDateForView = (
  startDate: string | Date,
  endDate?: string | Date | null,
): string => {
  if (endDate) {
    const startMomentDate = moment(startDate);
    const endMomentDate = moment(endDate);

    if (startMomentDate.isSame(endMomentDate)) {
      return GetDateInStringFormat(startDate);
    } else {
      return `${GetDateInStringFormat(startDate)} to ${GetDateInStringFormat(
        endDate,
      )}`;
    }
  } else {
    return GetDateInStringFormat(startDate);
  }
};

export function isBookingFilterFilled(
  filters: BookingPossibleFilters,
): boolean {
  for (const key in filters) {
    if (Object.prototype.hasOwnProperty.call(filters, key)) {
      const value = filters[key as keyof BookingPossibleFilters];
      if (value !== undefined && value !== null && value !== '') {
        return true;
      }
    }
  }
  return false;
}

export const TimeSlotValidator = (
  startTime: string | Date,
  slotScheduling?: SlotScheduleDays,
  numberOfElement?: number,
): boolean => {
  if (!slotScheduling) {
    return false;
  }
  if (typeof numberOfElement === 'number' && numberOfElement <= 0) {
    return true;
  }
  const currentDate = moment();
  const startDate = moment(slotScheduling.startDate);
  const currentTime = moment(startTime, 'HH:mm'); // Assuming startTime is in format HH:mm

  // Check if the start date is the current date
  if (startDate.isSame(currentDate, 'day')) {
    // Check if the start time is less than the current time
    if (currentTime.isBefore(currentDate, 'minute')) {
      return true; // Return true if start time is in the past
    }
  }

  return false; // Return false otherwise
};

export const isSlotExpired = (
  startTime: string | Date,
  slotScheduling?: SlotScheduleDays,
): boolean => {
  if (!slotScheduling) {
    return true;
  }
  const currentDate = moment();
  const startDate = moment(slotScheduling.startDate);
  const currentStartTime = moment(startTime, 'HH:mm');

  if (startDate.isSame(currentDate, 'day')) {
    if (currentStartTime.isBefore(currentDate, 'minute')) {
      return true;
    }
  }

  return false;
};

export function formatPrice(price: number | string): string {
  // Convert the price to a number
  const numericPrice = typeof price === 'string' ? parseFloat(price) : price;

  // Check if the numericPrice is a valid number
  if (!isNaN(numericPrice)) {
    // Format the price using toLocaleString() with options to include a thousands separator
    return numericPrice.toLocaleString('en-US');
  } else {
    // If the input price is not a valid number, return it as is
    return `${price}`;
  }
}

interface QuantityObject {
  [key: string]: any;
  quantity: number;
}

export function sumByKey<T extends QuantityObject>(
  arr: T[],
  key: keyof T,
): number {
  return arr.reduce((acc, curr) => acc + curr[key], 0);
}

export function arePriceCountsEqual(
  arr1?: PriceCount[],
  arr2?: PriceCount[],
): boolean {
  // Check if the arrays have different lengths or are undefined
  if (!arr1 || !arr2 || arr1.length !== arr2.length) {
    return false;
  }

  // Check if every element in arr1 matches the corresponding element in arr2
  return arr1.every((item, index) => isEqualWithoutId(item, arr2[index]));
}

function isEqualWithoutId(obj1: PriceCount, obj2: PriceCount): boolean {
  return (
    obj1.price === obj2.price &&
    obj1.noOfPrice === obj2.noOfPrice &&
    obj1.name === obj2.name
  );
}

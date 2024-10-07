import {
  CreateAssetStep1ApiRequest,
  CreateProductStep1Request,
  MinMaxType,
} from '../types';

import { ERROR_MESSAGE_REFUND_POLICY } from './static';
import { GetFormatedDate } from '../../../lib/helper/functional';
import { ImageUpload } from '@/types';
import { ProductDetails } from '@/features/product/types';
import { areJsonObjectsEqual } from '@/features/admin/constant/helper';

export function doTheyDiffer(prev: any, curr: any, typeOfArg: string) {
  if (typeOfArg === 'number') {
    return parseInt(prev) !== parseInt(curr);
  } else if (typeOfArg === 'string') {
    return prev !== curr;
  } else if (typeOfArg === 'Date') {
    const prevDate = GetFormatedDate(prev, true);
    const currentDate = GetFormatedDate(curr, true);
    return prevDate !== currentDate;
  } else if (typeOfArg === 'object') {
    return JSON.stringify(prev) !== JSON.stringify(curr);
  }
}
export const validateInput = ({
  min,
  max,
  days,
  hours,
  percentage,
}: {
  min: MinMaxType;
  max: MinMaxType;
  days: number;
  hours: number;
  percentage: number;
}) => {
  const totalHours = days * 24 + hours;
  if (days === 0 && hours === 0) {
    return {
      state: true,
      message: ERROR_MESSAGE_REFUND_POLICY.DAYSANDHOURS.ZERO,
    };
  }
  if (max.totalHours < totalHours) {
    return {
      state: true,
      message: ERROR_MESSAGE_REFUND_POLICY.TIME.min,
    };
  } else if (min.totalHours > totalHours) {
    return {
      state: true,
      message: ERROR_MESSAGE_REFUND_POLICY.TIME.max,
    };
  } else if (min.value > percentage) {
    return {
      state: true,
      message: ERROR_MESSAGE_REFUND_POLICY.VALUE.max,
    };
  } else if (max.value < percentage) {
    return {
      state: true,
      message: ERROR_MESSAGE_REFUND_POLICY.VALUE.min,
    };
  }
  return { state: false, message: '' };
};

export function isObjectUpdated(
  obj1: Record<string, any>,
  obj2: Record<string, any>,
): boolean {
  for (const key in obj1) {
    if (
      Object.prototype.hasOwnProperty.call(obj1, key) &&
      Object.prototype.hasOwnProperty.call(obj2, key)
    ) {
      if (obj1[key] !== obj2[key]) {
        return true; // Value updated for an existing key
      }
    }
  }

  for (const key in obj2) {
    if (!Object.prototype.hasOwnProperty.call(obj1, key)) {
      return true; // New key added in obj2
    }
  }

  return false; // No updates or new keys found
}

export const checkArray = (array1: any[], array2: any[]) => {
  if (array1?.length !== array2?.length) {
    return true;
  }
  return false;
};

function areNestedObjectsValid<T>(obj1: T, obj2: T, key: keyof T): boolean {
  return (
    obj1[key] !== null &&
    obj1[key] !== undefined &&
    obj2[key] !== null &&
    obj2[key] !== undefined &&
    typeof obj1[key] === 'object' &&
    typeof obj2[key] === 'object'
  );
}

export function findChangedProperties<T extends Record<string, any>>(
  oldObj: any,
  newObj: any,
): Partial<T> {
  const changedProperties: Partial<T> = {};

  for (const key in oldObj) {
    if (oldObj.hasOwnProperty(key) && newObj.hasOwnProperty(key)) {
      if (Array.isArray(oldObj[key]) && Array.isArray(newObj[key])) {
        if (checkArray(oldObj[key], newObj[key])) {
          changedProperties[key as keyof T] = newObj[key as keyof T];
        }
        continue;
      }
      if (areNestedObjectsValid(oldObj, newObj, key)) {
        if (areJsonObjectsEqual(oldObj[key], newObj[key])) {
          continue;
        }
      }
      if (oldObj[key as keyof T] !== newObj[key as keyof T]) {
        changedProperties[key as keyof T] = newObj[key as keyof T];
      }
    }
  }

  return changedProperties;
}

export function handleImagesToUpload<T extends { images?: Array<ImageUpload> }>(
  arr: T,
) {
  if (arr.images) {
    return arr.images.filter((item) => {
      if (item.id && !item.actionType) {
        return false;
      }
      return true;
    });
  }
  return [];
}

export function checkChangesAsset(
  prevBody: CreateAssetStep1ApiRequest,
  currentBody: CreateAssetStep1ApiRequest,
) {
  let changes: any = {}; // Object to store the changes

  for (const key of Object.keys(currentBody)) {
    if (key === 'addressdetails' || key === 'locationname') {
      continue;
    }
    if (key === 'startDate' || key === 'endDate') {
      if (doTheyDiffer(prevBody[key], currentBody[key], 'Date')) {
        changes[key] = currentBody[key];
      }
    } else if (key === 'bookingPrice') {
      if (doTheyDiffer(prevBody[key], currentBody[key], 'number')) {
        changes[key] = currentBody[key];
      }
    } else if (
      doTheyDiffer(
        prevBody[key as keyof typeof prevBody],
        currentBody[key as keyof typeof currentBody],
        'object',
      )
    ) {
      if (currentBody[key as keyof typeof currentBody]) {
        changes[key] = currentBody[key as keyof typeof currentBody];
      }
    }
  }
  if (changes.images) {
    changes.images = handleImagesToUpload(changes);
    if (changes.images && changes.images?.length === 0) {
      const { images, ...rest } = changes;
      changes = rest;
    }
  }
  return changes;
}
export function checkChangesProduct(
  prevBody: CreateProductStep1Request,
  currentBody: CreateProductStep1Request,
) {
  let changes: any = {}; // Object to store the changes

  for (const key of Object.keys(currentBody)) {
    if (key === 'startDate' || key === 'endDate') {
      if (doTheyDiffer(prevBody[key], currentBody[key], 'Date')) {
        changes[key] = currentBody[key];
      }
    } else if (
      key === 'turnAround' ||
      key === 'maxDays' ||
      key === 'minDays' ||
      key === 'actualPrice' ||
      key === 'basePrice'
    ) {
      if (doTheyDiffer(prevBody[key], currentBody[key], 'number')) {
        changes[key] = currentBody[key];
      }
    } else if (
      doTheyDiffer(
        prevBody[key as keyof typeof prevBody],
        currentBody[key as keyof typeof currentBody],
        'object',
      ) &&
      key in currentBody
    ) {
      if (currentBody[key as keyof typeof currentBody]) {
        changes[key] = currentBody[key as keyof typeof currentBody];
      }
    }
  }
  if (changes.images) {
    changes.images = handleImagesToUpload(changes);
    if (changes.images && changes.images?.length === 0) {
      const { images, ...rest } = changes;
      changes = rest;
    }
  }
  if (changes.locations) {
    changes.locations = handleLocations(changes, prevBody as ProductDetails);
    if (changes.locations && changes.locations?.length === 0) {
      const { locations, ...rest } = changes;
      changes = rest;
    }
  }
  return changes;
}

function handleLocations(
  arr: Partial<CreateProductStep1Request>,
  assetDetails: ProductDetails,
) {
  if (assetDetails) {
    if (
      assetDetails?.serviceLocations &&
      assetDetails.serviceLocations.length > 0
    ) {
      const allLocation = assetDetails?.serviceLocations
        .filter((ele) => ele.id)
        .map((ele) => ele.id);
      if (doTheyDiffer(allLocation, arr.locations, 'object')) {
        return arr.locations;
      }
    } else {
      return arr.locations;
    }
  } else {
    arr.locations;
  }
}

export function isArrayDiffer(
  previous: Record<string, any>[],
  current: Record<string, any>[],
): boolean {
  let changes: boolean = false;

  if (current.length !== previous.length) {
    return true;
  }

  for (const currentObj of current) {
    const sameExist = previous.find((obj) =>
      areJsonObjectsEqual(obj, currentObj),
    );

    if (!sameExist) {
      return true;
    } else {
      changes = false;
    }
  }

  return changes;
}

import { User } from '@/types';
import { removeEmptyKeys } from '@/features/rating/constant/static';

export function getObjectDifference<
  T extends Record<
    string,
    string | null | number | (string | undefined)[] | undefined
  >,
>(user: T, bodyData: T): Partial<T> {
  const differenceObject: Partial<T> = {};

  // Check if user or bodyData is null or undefined
  if (user == null && bodyData == null) {
    return differenceObject; // Return empty object if either is null or undefined
  }
  if (user == null) {
    return bodyData; // Return empty object if either is null or undefined
  }
  if (bodyData === null) {
    return differenceObject;
  }

  // Iterate through the keys of bodyData
  for (const key in bodyData) {
    if (Object.hasOwnProperty.call(bodyData, key)) {
      // Check if the key exists in the user object
      if (Object.prototype.hasOwnProperty.call(user, key)) {
        // Compare the values
        if (Array.isArray(user[key])) {
          // If the value is an array, compare arrays
          if (!arraysEqual(user[key] as string[], bodyData[key] as string[])) {
            // If arrays are different, include in differenceObject
            differenceObject[key] = bodyData[key];
          }
        } else if (user[key] !== bodyData[key]) {
          // If values are different, include in differenceObject
          differenceObject[key] = bodyData[key];
        }
      } else {
        // If key doesn't exist in user, include in differenceObject
        differenceObject[key] = bodyData[key];
      }
    }
  }
  return differenceObject;
}

// Utility function to compare arrays
function arraysEqual(arr1: string[], arr2: string[]): boolean {
  if (arr1.length !== arr2.length) return false;
  for (let i = 0; i < arr1.length; i++) {
    if (arr1[i] !== arr2[i]) return false;
  }
  return true;
}

export const getBodyDiffrence = (bodyData: User, user: User) => {
  let personalDetail = getObjectDifference(
    {
      firstName: user.firstName,
      lastName: user.lastName,
      contactNumber: user.contactNumber,
      dateOfBirth: user.dateOfBirth,
      email: user.email,
    },
    {
      firstName: bodyData.firstName,
      lastName: bodyData.lastName,
      contactNumber: bodyData.contactNumber,
      dateOfBirth: bodyData.dateOfBirth,
      email: bodyData.email,
    },
  );
  // personalDetail = removeEmptyKeys(personalDetail);
  if (!bodyData.userDetails) {
    return personalDetail;
  }
  let otherDetail = getObjectDifference(user.userDetails, bodyData.userDetails);
  otherDetail = removeEmptyKeys(otherDetail);
  let diff: User = {
    ...personalDetail,
    userDetails: { ...otherDetail },
  } as User;
  if (Object.keys(otherDetail).length === 0) {
    diff = personalDetail as User;
  }
  return diff;
};

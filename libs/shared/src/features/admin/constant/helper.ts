export function areJsonObjectsEqual(
  obj1: Record<string, any>,
  obj2: Record<string, any>,
): boolean {
  // Check if the keys in obj1 and obj2 are the same
  const keys1 = Object.keys(obj1);
  const keys2 = Object.keys(obj2);

  if (keys1.length !== keys2.length) {
    return false;
  }

  // Check if each key in obj1 has the same value in obj2
  for (const key of keys1) {
    if (!(key in obj2) || obj1[key] !== obj2[key]) {
      return false;
    }
  }

  return true;
}

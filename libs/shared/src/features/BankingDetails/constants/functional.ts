export function getChangedFields<T>(originalObj: T, newObj: T): Partial<T> {
  const changedFields: Partial<T> = {};

  for (const key in newObj) {
    if (Object.prototype.hasOwnProperty.call(newObj, key)) {
      if (newObj[key as keyof T] !== originalObj[key as keyof T]) {
        changedFields[key as keyof T] = newObj[key as keyof T];
      }
    }
  }

  return changedFields;
}

function arraysEqual(a: any[], b: any[]): boolean {
  if (a === b) return true;
  if (a == null || b == null) return false;
  if (a.length !== b.length) return false;

  for (let i = 0; i < a.length; ++i) {
    if (a[i] !== b[i]) return false;
  }
  return true;
}

export function getNestedChangedFields<T>(
  originalObj: T,
  newObj: T,
): Partial<T> {
  const changedFields: Partial<T> = {};
  if (!originalObj || !newObj) {
    return newObj;
  }
  for (const key in newObj) {
    if (Object.prototype.hasOwnProperty.call(newObj, key)) {
      const newValue = newObj[key as keyof T];
      const originalValue = originalObj[key as keyof T];

      if (Array.isArray(newValue) && Array.isArray(originalValue)) {
        if (!arraysEqual(newValue, originalValue)) {
          changedFields[key as keyof T] = newValue;
        }
      } else if (newValue !== originalValue) {
        changedFields[key as keyof T] = newValue;
      }
    }
  }

  return changedFields;
}

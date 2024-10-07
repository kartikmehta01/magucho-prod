import { FilterValueType, TableFilterStoreType } from '@/types';

export const ConvertToFiltersType = (
  input: TableFilterStoreType,
): FilterValueType => {
  const output: FilterValueType = {};

  for (const key in input) {
    if (input.hasOwnProperty(key)) {
      const value = input[key];
      output[key] =
        typeof value === 'boolean' ? value.toString() : (value as string);
    }
  }

  return output;
};

import moment from 'moment';
import { StatusHistory } from '../types';

export function sortByDate(items: StatusHistory[]): StatusHistory[] {
  let elements = items?.slice();
  if (!elements.length) return elements;

  // Check if all dates are valid
  const allDatesValid = elements.every((item) =>
    moment(item?.createdAt, moment.ISO_8601, true).isValid(),
  );
  if (!allDatesValid) return elements;

  // Sort items by date

  return elements?.sort((a, b) =>
    moment(b?.createdAt).diff(moment(a?.createdAt)),
  );
}

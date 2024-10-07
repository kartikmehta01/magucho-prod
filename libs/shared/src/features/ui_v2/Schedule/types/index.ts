import { SlotDayStatus } from '@/features/AssetDetails/types';

export interface IDateRangeProps {
  startDate: ICustomDates;
  endDate: ICustomDates;
  status?: SlotDayStatus;
}

export type ICustomDates = Date | null;

interface Slot {
  start: Date;
  end: Date;
  type: 'multi-day' | 'time-slot';
  scheduleId: string;
  slotId: string;
  availableCount: number;
}

interface ProductExperience {
  productId: string;
  productName: string;
  experienceId: string;
  productExperienceId: string;
  experienceName: string;
  isMultiDay: boolean;
  slots: Slot[];
}

interface ScheduleResponse {
  data: ProductExperience[];
  statusCode: number;
}
interface ExperienceQuantity {
  productExperienceId: string;
  productId: string;
  quantity: number;
  scheduleId: string;
  slotId: string;
}

interface BookingSchedule {
  experienceAndQuantity: ExperienceQuantity[];
  isMultiDay: boolean;
  slotType: 'multi-day' | 'time-slot';
  scheduledFrom: string;
  scheduledTo: string;
}

// processed slots

interface SlotInfo extends Slot {
  dateKey: string;
  timeKey: string;
  startDate: Date;
  productExperienceId: string;
  productId: string;
  productName: string;
  isMultiDay: boolean;
}

interface ProductSlots {
  [productName: string]: SlotInfo[] | SlotInfo; // Array for time-slots, single slot for multi-day
}

interface TimeSlotGroup {
  morning: SlotInfo[];
  evening: SlotInfo[];
}

interface ProductTimeSlots {
  [productName: string]: TimeSlotGroup;
}

interface DaySchedule {
  date: Date;
  products: ProductTimeSlots | ProductSlots; // ProductTimeSlots for time-slot, ProductSlots for multi-day
}

interface TabDataGroup {
  slotType: 'multi-day' | 'time-slot';
  slots: DaySchedule[];
}

export type { 
  Slot, 
  ProductExperience, 
  ScheduleResponse, 
  ExperienceQuantity, 
  BookingSchedule,
  SlotInfo,
  ProductSlots,
  DaySchedule,
  TabDataGroup,
  TimeSlotGroup,
  ProductTimeSlots,
};

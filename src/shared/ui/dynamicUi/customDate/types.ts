export type CalendarDay = {
  day: number;
  isPrev: boolean;
  isWeekend?: boolean;
};

export type CustomDateProps = {
  onSelectDay?: (date: Date) => void;
  selectedDate?: Date;
  availabilityMap?: Record<string, boolean>;
  onMonthChange?: (year: number, month: number) => void
};

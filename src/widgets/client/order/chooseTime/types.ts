export type Slot = {
  from: Date;
  to: Date;
};

export interface IChooseTime {
  date: Date | null;
  totalTimeMinutes: number;
  slots: Slot[];
  onChooseTime?: (time: string) => void;
  chosenTime?: string | null;
}

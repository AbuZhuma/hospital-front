import { Appointment } from "@/services/types/booking";

export interface ICreateAnamnezForm {
  appointment: Appointment;
  isOpen: boolean;
  setIsOpen: (v: boolean) => void;
  initialValue?: string;
}

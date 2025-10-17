import { Anamnez, Appointment } from "@/services/types/booking";

export interface IAnamnezList {
  list: Anamnez[];
  appointment: Appointment;
}

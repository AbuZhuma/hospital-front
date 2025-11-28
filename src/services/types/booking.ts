import { Patient } from "./patients";
import { Service, SubService } from "./services";
import { Staff } from "./staff";

export interface AvailabilityParams {
  serviceId: number;
  subserviceIds: string;
  from?: string;
  to?: string;
}


export interface Slot {
  from: Date;
  to: Date;
}

export interface BookAppointmentDto {
  serviceId: number;
  subserviceIds: number[];
  startTime: Date;
  patientId: number;
  isExtra: boolean;
}
export interface EditAppointentDto {
  appointmentId: number;
  is_aproved: boolean;
  check: string;
  dvd: boolean;
  print: boolean;
}
export interface AnamnezDto {
  appointmentId: number;
  text: string;
}
export interface Anamnez {
  text: string;
  staffId: number;
  staffName: string;
}

export interface RescheduleDto {
  appointmentId: number;
  startTime: Date;
}

export interface DeleteBookingDto {
  appointmentId: number;
}

export interface Appointment {
  appointment_id: number;
  service_id: number;
  start_time: string;
  end_time: string;
  isExtra: boolean;
  check?: string;
  is_aproved?: boolean;
  anamnez: Anamnez[];
  dvd?: boolean;
  print?: boolean;
  patient_id: number;
  subservices: SubService[];
  service: Service;
  patient: Patient;
}
export interface DayAvailability {
  date: Date;
  status: "available" | "unavailable";
  slots: Slot[];
}

export interface AppointmentState {
  appointments: Appointment[] | null;
  availability: DayAvailability[] | null;
  searchResult: Appointment[] | null;
  selected: Appointment | null;
  service_id: number | null;
  sub_services: SubService[] | null;
  choosed_sub_services: SubService[];
  loading: boolean;
  error: string | null;
}

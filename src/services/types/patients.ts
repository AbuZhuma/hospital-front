import { Appointment } from "./booking";

export interface Patient {
  patient_id: number;
  full_name: string;
  birth_date: string;
  phone: string;
  appointments: Appointment[];
}

export interface RegisterPatientDto {
  full_name: string;
  birth_date: string;
  phone: string;
  password: string;
}

export interface LoginPatientDto {
  phone: string;
  password: string;
}

export interface PatientAuthResponse {
  patient: Patient;
  accessToken: string;
  refreshToken: string;
}

export interface UpdatePatientDto {
  full_name?: string;
  birth_date?: string;
  phone?: string;
  password?: string;
}
export interface PatientLoginResponse {
  patient: Patient;
  accessToken: string;
  refreshToken: string;
}

export interface UserState {
  user: Patient | null;
  accessToken: string | null;
  refreshToken: string | null;
  loading: boolean;
  error: string | null;
}

export interface PatientState {
  patients: Patient[];
  loading: boolean;
  error: string | null;
}

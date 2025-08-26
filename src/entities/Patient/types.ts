export interface Patient {
  id: string;
  name: string;
  age: number;
  email: string;
}

export interface AddPatientRequest {
  name: string;
  age: number;
  email: string;
}

import { api } from '@/shared/api/api';
import type { Patient, AddPatientRequest } from './types';

export const patientApi = api.injectEndpoints({
  endpoints: (build) => ({
    getPatients: build.query<Patient[], void>({
      query: () => ({ url: '/patients', method: 'GET' }),
    }),
    addPatient: build.mutation<Patient, AddPatientRequest>({
      query: (body) => ({ url: '/patients', method: 'POST', data: body }),
    }),
  }),
  overrideExisting: false,
});

export const { useGetPatientsQuery, useAddPatientMutation } = patientApi;

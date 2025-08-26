import { z } from 'zod';

export const addPatientSchema = z.object({
  name: z.string().min(2, 'Имя должно быть минимум 2 символа'),
  age: z.number().min(0, 'Возраст не может быть отрицательным'),
  email: z.string().email('Неверный email'),
});

export type AddPatientFormData = z.infer<typeof addPatientSchema>;

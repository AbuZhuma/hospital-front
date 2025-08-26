'use client';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { addPatientSchema, AddPatientFormData } from '../model/patientValidation';
import { useAddPatientMutation } from '../api';

export const AddPatientForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AddPatientFormData>({
    resolver: zodResolver(addPatientSchema),
  });

  const [addPatient] = useAddPatientMutation();

  const onSubmit = async (data: AddPatientFormData) => {
    try {
      await addPatient(data).unwrap();
      alert('Пациент добавлен!');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div>
        <input {...register('name')} placeholder="Имя" />
        {errors.name && <span>{errors.name.message}</span>}
      </div>
      <div>
        <input type="number" {...register('age', { valueAsNumber: true })} placeholder="Возраст" />
        {errors.age && <span>{errors.age.message}</span>}
      </div>
      <div>
        <input {...register('email')} placeholder="Email" />
        {errors.email && <span>{errors.email.message}</span>}
      </div>
      <button type="submit">Добавить</button>
    </form>
  );
};

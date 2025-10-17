"use client";
import { FC, useEffect, useState } from "react";
import styles from "./styles.module.scss";
import CustomInput from "@/shared/ui/dynamicUi/customInput/CustomInput";
import CustomButton from "@/shared/ui/dynamicUi/customButton/CustomButton";
import { IEditPatient } from "./types";
import { useAppDispatch, useAppSelector } from "@/shared/hooks/useRedux";
import { getOnePatient } from "@/services/store/patientSlice/utils";
import { updateOnePatient } from "@/services/store/patientSlice/utils";
import { Patient } from "@/services/types/patients";
import { useModal } from "@/shared/hooks/useModal";

const EditPatient: FC<IEditPatient> = ({ patientId }) => {
  const dispatch = useAppDispatch();
  const { patients, loading, error } = useAppSelector((state) => state.patients);
  const { close } = useModal();
  const [formData, setFormData] = useState({
    full_name: "",
    birth_date: "",
    phone: "",
    password: ""
  });

  const onChange = (f: string, v: string) => {
    setFormData((prev) => ({ ...prev, [f]: v }));
  };

  const onSubmit = () => {
    if (!formData.full_name || !formData.birth_date || !formData.phone) {
      alert("Пожалуйста, заполните обязательные поля.");
      return;
    }

    const updatedData = {
      ...formData,
      birth_date: new Date(formData.birth_date).toISOString()
    };

    dispatch(updateOnePatient({ id: patientId, updates: updatedData }));
    close();
  };

  useEffect(() => {
    if (patientId) {
      dispatch(getOnePatient({ id: patientId }));
    }
  }, [dispatch, patientId]);

  useEffect(() => {
    const patient = patients.find((p: Patient) => p.patient_id === patientId);
    if (patient) {
      setFormData({
        full_name: patient.full_name || "",
        birth_date: patient.birth_date ? patient.birth_date.split("T")[0] : "",
        phone: patient.phone || "",
        password: ""
      });
    }
  }, [patients, patientId]);

  return (
    <div className={styles.container}>
      <p className={styles.title}>Редактирование пациента</p>

      {loading ? (
        <p className={styles.loading}>Загрузка...</p>
      ) : (
        <div className={styles.form}>
          <CustomInput
            value={formData.full_name}
            setValue={(s) => onChange("full_name", s)}
            label="ФИО*"
            placeHolder="Введите полное имя"
          />

          <div className={styles.row}>
            <CustomInput
              type="date"
              value={formData.birth_date}
              setValue={(s) => onChange("birth_date", s)}
              label="Дата рождения*"
            />

            <CustomInput
              type="tel"
              value={formData.phone}
              setValue={(s) => onChange("phone", s)}
              label="Телефон*"
              placeHolder="+996..."
            />
          </div>

          <CustomInput
            type="password"
            value={formData.password}
            setValue={(s) => onChange("password", s)}
            label="Пароль (если нужно изменить)"
            placeHolder="Новый пароль"
          />

          {error && <p className={styles.error}>{error}</p>}

          <CustomButton onClick={onSubmit} text="Сохранить изменения" />
        </div>
      )}
    </div>
  );
};

export default EditPatient;

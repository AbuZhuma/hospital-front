"use client";
import { FC } from "react";
import styles from "./styles.module.scss";
import { IPatientView } from "./types";
import { formatDate } from "@/shared/helpers/utils";
import { useModal } from "@/shared/hooks/useModal";

const PatientView: FC<IPatientView> = ({ patient }) => {
  const { open } = useModal();
  return (
    <div className={styles.staff}>
      <div className={styles.info}>
        <p className={styles._in}>
          <span>ФИО:</span>
          {patient.full_name}
        </p>
        <p className={styles._in}>
          <span>Дата рождения:</span>
          {formatDate(patient.birth_date)}
        </p>
        <p className={styles._in}>
          <span>Номер телефона:</span>
          {patient.phone}
        </p>
      </div>

      <img
        className={styles.delete}
        src="/icons/edit_button.svg"
        alt="Изменить"
        onClick={() => open("editPatient", { patientId: patient.patient_id })}
      />
    </div>
  );
};

export default PatientView;

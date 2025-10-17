import React, { FC } from "react";
import styles from "./styles.module.scss";
import { IClientAppointmentsList } from "./types";
import Link from "next/link";
import { formatDate } from "@/shared/helpers/utils";

const ClientAppointmentsList: FC<IClientAppointmentsList> = ({ appointments }) => {
  return (
    <div className={styles.container}>
      {!appointments || appointments?.length === 0 ? (
        <p className={styles.empty}>Нет записей</p>
      ) : (
        appointments?.map((el) => {
          return (
            <Link
              key={el.appointment_id}
              href={`/order/${el.appointment_id}`}
              className={styles.card}
            >
              <div className={styles.header}>
                <h3>{el.patient.full_name}</h3>
                <span className={styles.date}>{formatDate(el.start_time)}</span>
              </div>

              <div className={styles.info}>
                <p>
                  <strong>Телефон:</strong> {el.patient.phone || "—"}
                </p>
                <p>
                  <strong>Услуга:</strong> {el.service.name}{" "}
                  <span className={styles.subCount}>({el.subservices.length})</span>
                </p>
              </div>
            </Link>
          );
        })
      )}
    </div>
  );
};

export default ClientAppointmentsList;

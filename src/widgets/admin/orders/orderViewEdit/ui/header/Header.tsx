import { FC } from "react";
import styles from "./styles.module.scss";
import { Appointment } from "@/services/types/booking";
import { formatDate } from "@/shared/helpers/utils";

interface Props {
  el: Appointment;
  open: boolean;
  setOpen: (v: boolean) => void;
  editMode: boolean;
  setEditMode: (v: boolean) => void;
}

const Header: FC<Props> = ({ el, open, setOpen, editMode, setEditMode }) => {
  return (
    <div className={styles.header}>
      <div className={`${styles.label} ${styles.full}`}>
        <p className={styles._title}>ФИО</p>
        <p className={styles._text}>{el.patient?.full_name}</p>
      </div>

      <div className={`${styles.label} ${styles.services}`}>
        <p className={styles._title}>Услуги ({el.subservices?.length})</p>
        {open ? (
          el.subservices.map((s, i) => (
            <p key={i} className={styles._text}>
              {s.name}
            </p>
          ))
        ) : (
          <p className={styles._text}>{el.subservices && el.subservices[0]?.name}</p>
        )}
      </div>

      <div className={`${styles.label}`}>
        <p className={styles._title}>Время записи</p>
        <p className={styles._text}>{formatDate(el.start_time)}</p>
      </div>

      <div className={styles.controll_btns}>
        <img src="/icons/edit_button.svg" alt="edit" onClick={() => setEditMode(!editMode)} />
        <img
          src="/icons/opener.svg"
          alt="open"
          className={open ? styles.iconOpen : styles.iconClose}
          onClick={() => setOpen(!open)}
        />
      </div>
    </div>
  );
};

export default Header;

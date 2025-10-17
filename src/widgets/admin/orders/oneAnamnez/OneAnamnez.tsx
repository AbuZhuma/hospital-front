import { FC, useState } from "react";
import styles from "./styles.module.scss";
import { IOneAnamnez } from "./types";
import CreateAnamnezForm from "../createAnamnezForm/CreateAnamnezForm";

const OneAnamnez: FC<IOneAnamnez> = ({ anamnez, appointment }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={styles.anamnez}>
      <p className={styles._name}>{anamnez.staffName}</p>
      {isOpen ? (
        <CreateAnamnezForm
          initialValue={anamnez.text}
          appointment={appointment}
          isOpen={isOpen}
          setIsOpen={setIsOpen}
        />
      ) : (
        <p className={styles._text}>{anamnez.text}</p>
      )}
      <img
        className={styles.edit}
        src="/icons/edit_button.svg"
        onClick={() => setIsOpen(!isOpen)}
      />
    </div>
  );
};

export default OneAnamnez;

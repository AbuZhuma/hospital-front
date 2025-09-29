import { FC } from "react";
import styles from "./styles.module.scss";
import { ICustomInput } from "./types";

const CustomInput: FC<ICustomInput> = ({ placeHolder, value, setValue, label, type }) => {
  return (
    <div className={styles.inputWrapper}>
      {label && <label className={styles.label}>{label}</label>}
      <input
        type={type}
        placeholder={placeHolder}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className={`${styles.input} ${type === "date" ? styles.dateInput : ""}`}
      />
    </div>
  );
};

export default CustomInput;

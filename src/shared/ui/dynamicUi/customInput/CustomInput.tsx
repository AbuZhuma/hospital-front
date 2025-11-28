import { FC } from "react";
import styles from "./styles.module.scss";
import { ICustomInput } from "./types";

const CustomInput: FC<ICustomInput> = ({
  placeHolder = "",
  width = "",
  paddings = "13px 15px",
  value,
  height = "",
  setValue,
  label = "",
  type = "text",
  textarea = false, 
  className = ""
}) => {
  return (
    <div className={styles.inputWrapper}>
      {label && <label className={styles.label}>{label}</label>}

      {textarea ? (
        <textarea
          placeholder={placeHolder}
          style={{ padding: paddings, width, height }}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className={`${styles.input} ${styles.textarea}`}
        />
      ) : (
        <input
          type={type}
          placeholder={placeHolder}
          style={{ padding: paddings, width }}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className={`${styles.input} ${type === "date" ? styles.dateInput : ""}`}
        />
      )}
    </div>
  );
};

export default CustomInput;

import { FC } from "react";
import styles from "./styles.module.scss";
import { IAboutUsStat } from "./types";

const AboutUsStat: FC<IAboutUsStat> = ({ variant, text, subText }) => {
  return (
    <div className={`${styles.stat} ${variant === "white" ? styles.white : styles.green}`}>
      <p className={styles.text}>{text}</p>
      {subText ? <p className={styles.subtext}>{subText}</p> : null}
      {variant === "green" ? <img src="/icons/arrow_right_fill.svg" alt="" /> : null}
    </div>
  );
};

export default AboutUsStat;

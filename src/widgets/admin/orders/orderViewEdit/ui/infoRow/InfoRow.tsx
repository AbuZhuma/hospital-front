import { FC, ReactNode } from "react";
import styles from "./styles.module.scss";

const InfoRow: FC<{ title: string; value: string | ReactNode }> = ({ title, value }) => (
  <div className={`${styles.label} ${styles.horisontal}`}>
    <p className={styles._title}>{title}</p>
    <div>{value}</div>
  </div>
);

export default InfoRow;

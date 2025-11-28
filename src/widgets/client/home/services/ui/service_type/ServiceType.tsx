import { FC } from "react";
import styles from "./styles.module.scss";
import { IServiceType } from "./types";

const ServiceType: FC<IServiceType> = ({ text, icon }) => {
  return (
    <div className={styles.one_type}>
      <img src={icon} className={styles.icon} />
      <p className={styles.text}>{text}</p>
    </div>
  );
};

export default ServiceType;

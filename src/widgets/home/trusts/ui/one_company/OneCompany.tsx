import { FC } from "react";
import styles from "./styles.module.scss";
import { IOneCompany } from "./types";

const OneCompany: FC<IOneCompany> = ({ icon }) => {
  return (
    <div className={styles.company}>
      <img src={icon} alt="" />
    </div>
  );
};

export default OneCompany;

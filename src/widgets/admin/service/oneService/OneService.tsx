import { FC } from "react";
import { IOneService } from "./types";
import styles from "./styles.module.scss";

const OneService: FC<IOneService> = ({ title, onClick }) => {
  return (
    <div className={styles.one} onClick={onClick}>
      <p>{title}</p>
      <div className={styles.glow}></div>
    </div>
  );
};

export default OneService;

import { FC } from "react";
import styles from "./styles.module.scss";
import { IOneService } from "./types";

const OneService: FC<IOneService> = ({ title, icon, id, active, onClick }) => {
  return (
    <div className={styles.one} onClick={() => onClick(title)}>
      {/* <img src={icon} alt="" /> */}
      <p className={`${styles.title} ${id === active ? styles.active : styles.inActive}`}>
        {title}
      </p>
    </div>
  );
};

export default OneService;

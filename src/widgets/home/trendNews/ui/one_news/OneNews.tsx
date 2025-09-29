import { FC } from "react";
import styles from "./styles.module.scss";
import { IOneNews } from "./types";

const OneNews: FC<IOneNews> = ({ img, desc, date }) => {
  return (
    <div className={styles.one}>
      <img className={styles.img} src={img} alt="" />
      <p className={styles.desc}>{desc}</p>
      <div className={styles.bottom}>
        <p className={styles.date}>{date}</p>
        <button className={styles.btn}>Читать</button>
      </div>
    </div>
  );
};

export default OneNews;

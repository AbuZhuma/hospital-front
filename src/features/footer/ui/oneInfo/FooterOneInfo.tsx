import { FC, ReactNode } from "react";
import styles from "./styles.module.scss";
import { IFooterOneInfo } from "./types";

const FooterOneInfo: FC<IFooterOneInfo> = ({ icon, inner }) => {
  return (
    <div className={styles.info}>
      <img src={icon} alt="" />
      <div className={styles._texts}>
        {inner.map((el, i) => (
          <p key={i} className={styles._text}>
            {el[0]}
            {el[1] ? <span>{el[1]}</span> : ""}
          </p>
        ))}
      </div>
    </div>
  );
};

export default FooterOneInfo;

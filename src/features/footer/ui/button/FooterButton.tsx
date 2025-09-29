import { FC } from "react";
import styles from "./styles.module.scss";
import { IFooterButton } from "./types";

const FooterButton: FC<IFooterButton> = ({ text, color, icon }) => {
  return (
    <button className={styles.button} style={{ color }}>
      {text} <img src={icon} alt="" />
    </button>
  );
};

export default FooterButton;

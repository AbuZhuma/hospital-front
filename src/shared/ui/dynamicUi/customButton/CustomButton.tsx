"use client";
import { FC } from "react";
import styles from "./styles.module.scss";
import { ICustomButton } from "./types";

const CustomButton: FC<ICustomButton> = ({ variant = "blue", onClick = () => {}, text, icon }) => {
  return (
    <button onClick={onClick} className={`${styles.order_btn} ${styles[variant]}`}>
      {text}
      {icon ? (
        <img src={`/icons/arrow_right_${variant === "white" ? "blue" : "white"}.svg`} alt="" />
      ) : null}
    </button>
  );
};

export default CustomButton;

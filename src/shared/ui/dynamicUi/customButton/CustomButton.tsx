"use client";
import { FC } from "react";
import styles from "./styles.module.scss";
import { ICustomButton } from "./types";

const CustomButton: FC<ICustomButton> = ({
  variant = "blue",
  paddings = "15px 50px",
  onClick = () => {},
  text,
  icon = false
}) => {
  return (
    <button
      onClick={onClick}
      style={{ padding: paddings }}
      className={`${styles.order_btn} ${styles[variant]}`}
    >
      {text}
      {icon ? (
        <img src={`/icons/arrow_right_${variant === "white" ? "blue" : "white"}.svg`} alt="" />
      ) : null}
    </button>
  );
};

export default CustomButton;

"use client";
import { FC, useState } from "react";
import styles from "./styles.module.scss";
import { IOneSubService } from "./types";

const OneSubService: FC<IOneSubService> = ({ title, variant = "add", time, price }) => {
  const [active, setActive] = useState(false);
  return (
    <div className={styles.one}>
      <div className={`${styles._block} ${styles.title}`}>{title}</div>
      <div className={styles.controller}>
        <div className={`${styles._block} ${styles.time}`}>{time}</div>
        <div className={`${styles._block} ${styles.price}`}>{price}</div>
        <div className={`${styles._block} ${styles.checkout}`} onClick={() => setActive(!active)}>
          {variant === "add" ? (
            <img src={active ? "/icons/stroke.svg" : "/icons/stroke_gray.svg"} alt="" />
          ) : null}
          {variant === "delete" ? (
            <img src={active ? "/icons/trash.svg" : "/icons/trash_fill.svg"} alt="" />
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default OneSubService;

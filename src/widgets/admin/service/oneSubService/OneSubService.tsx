"use client";
import { FC } from "react";
import styles from "./styles.module.scss";
import { IOneSubService } from "./types";

const OneSubService: FC<IOneSubService> = ({ variant = "add", onClick, el, active }) => {
  return (
    <div className={styles.one} onClick={onClick}>
      <div className={`${styles._block} ${styles.title}`}>{el.name}</div>
      <div className={styles.controller}>
        <div className={`${styles._block} ${styles.time}`}>{el.duration} мин</div>
        <div className={`${styles._block} ${styles.price}`}>{el.price} сом</div>
        <div className={`${styles._block} ${styles.checkout}`}>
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

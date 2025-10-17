"use client";
import { FC } from "react";
import styles from "./styles.module.scss";
import { ICustomPage } from "./types";
import Link from "next/link";

const CustomPage: FC<ICustomPage> = ({
  children,
  title = "",
  backTitle = "На главную",
  onBack,
  link = "/",
  noLink = false
}) => {
  return (
    <div className={styles.dropup}>
      <div className={styles.header}>
        {onBack && !noLink ? (
          <div className={styles.backLink} onClick={onBack}>
            <img src="/icons/arrow_left.svg" />
            <p>{backTitle}</p>
          </div>
        ) : !noLink ? (
          <Link className={styles.backLink} href={link}>
            <img src="/icons/arrow_left.svg" />
            <p>{backTitle}</p>
          </Link>
        ) : null}
        <p className={styles.title}>{title}</p>
      </div>
      <div className={styles.content}>{children}</div>
    </div>
  );
};

export default CustomPage;

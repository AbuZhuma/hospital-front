"use client";
import { FC } from "react";
import styles from "./styles.module.scss";
import { IMainLogo } from "./types";
import { useRouter } from "next/navigation";

const MainLogo: FC<IMainLogo> = ({ variant = "blue" }) => {
  const router = useRouter();
  return (
    <div className={styles.logo} onClick={() => router.push("/")}>
      {variant === "blue" && <img src="/images/logo_blue.png" alt="logo" className={styles._img} />}
      {variant === "white" && (
        <img src="/images/logo_white.png" alt="logo" className={styles._img} />
      )}

      <div
        className={`${styles._txt_container} ${variant === "blue" ? styles.blue : styles.white}`}
      >
        <p className={styles._small}>МИНИСТЕРСТВО ЗДРАВООХРАНЕНИЯ КЫРГЫЗСКОЙ РЕСПУБЛИКИ</p>
        <p className={styles._bigger}>НАЦИОНАЛЬНЫЙ ГОСПИТАЛЬ</p>
      </div>
    </div>
  );
};

export default MainLogo;

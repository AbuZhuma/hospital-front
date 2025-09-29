"use client";
import MainLogo from "@/shared/ui/staticUi/mainLogo/MainLogo";
import styles from "./styles.module.scss";
import CustomButton from "@/shared/ui/dynamicUi/customButton/CustomButton";
import { useRouter } from "next/navigation";
import { useMedia } from "@/shared/hooks/useMedia";
import { useEffect } from "react";
import NavMenu from "../navMenu/NavMenu";

const HeaderTop = () => {
  const router = useRouter();
  const { width, type } = useMedia();

  return (
    <div className={styles.top}>
      <MainLogo />
      {type === "desktop" ? (
        <>
          <div className={styles.phones}>
            <p className={styles._one}>
              0709 905 511 <span>Общий колл-центр</span>
            </p>
            <p className={styles._one}>
              0312 621 014 <span>Приемная</span>
            </p>
          </div>
          <CustomButton icon onClick={() => router.push("/order")} text="Записаться на услугу" />
        </>
      ) : (
        <NavMenu />
      )}
    </div>
  );
};

export default HeaderTop;

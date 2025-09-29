"use client";
import styles from "./styles.module.scss";
import HeaderTop from "../../widgets/header/top/HeaderTop";
import HeaderBottom from "../../widgets/header/bottom/HeaderBottom";
import { useMedia } from "@/shared/hooks/useMedia";

const Header = () => {
  const { type } = useMedia();
  return (
    <header className={styles.header}>
      <HeaderTop />
      {type === "desktop" ? <HeaderBottom /> : null}
    </header>
  );
};

export default Header;

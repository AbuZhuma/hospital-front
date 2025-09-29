"use client";
import styles from "./styles.module.scss";
import CustomButton from "@/shared/ui/dynamicUi/customButton/CustomButton";
import { useModal } from "@/shared/hooks/useModal";
import NavMenu from "../navMenu/NavMenu";

const HeaderBottom = () => {
  const { open } = useModal();
  return (
    <div className={styles.bottom}>
      <CustomButton onClick={() => open("login")} text="Вход" icon={false} variant="white" />
      <NavMenu />
    </div>
  );
};

export default HeaderBottom;

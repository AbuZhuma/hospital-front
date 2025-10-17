"use client";
import CustomButton from "@/shared/ui/dynamicUi/customButton/CustomButton";
import styles from "./styles.module.scss";
import { useModal } from "@/shared/hooks/useModal";

const StaffControll = () => {
  const { open } = useModal();
  return (
    <div className={styles.controller}>
      <CustomButton onClick={() => open("createStaff")} paddings="10px" text="Создать сотрудника" />
    </div>
  );
};

export default StaffControll;

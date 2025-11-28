"use client";
import MainLogo from "@/shared/ui/staticUi/mainLogo/MainLogo";
import styles from "./styles.module.scss";
import CustomButton from "@/shared/ui/dynamicUi/customButton/CustomButton";
import { useRouter } from "next/navigation";

const AdminHeaderTop = () => {
  const router = useRouter();
  return (
    <div className={styles.top}>
      <MainLogo />
      <CustomButton icon onClick={() => router.push("/admin/order/create")} text="Создать запись" />
    </div>
  );
};

export default AdminHeaderTop;

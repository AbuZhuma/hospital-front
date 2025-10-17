"use client";
import styles from "./styles.module.scss";
import CustomButton from "@/shared/ui/dynamicUi/customButton/CustomButton";
import AdminNavMenu from "../navMenu/AdminNavMenu";
import { useRouter } from "next/navigation";
import { selectIsStaffSigned } from "@/services/store/staffSlice/staffSlice";
import { useAppSelector } from "@/shared/hooks/useRedux";

const AdminHeaderBottom = () => {
  const router = useRouter();
  const isSigned = useAppSelector(selectIsStaffSigned);

  return (
    <div className={styles.bottom}>
      <CustomButton
        onClick={() => router.push(`/admin/${isSigned ? "profile" : "login"}`)}
        text={isSigned ? "Профиль" : "Вход"}
        icon={false}
        variant="white"
      />
      <AdminNavMenu />
    </div>
  );
};

export default AdminHeaderBottom;

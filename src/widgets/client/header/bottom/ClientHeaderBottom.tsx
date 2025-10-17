"use client";
import styles from "./styles.module.scss";
import CustomButton from "@/shared/ui/dynamicUi/customButton/CustomButton";
import { useModal } from "@/shared/hooks/useModal";
import ClientNavMenu from "../navMenu/ClientNavMenu";
import { useAppSelector } from "@/shared/hooks/useRedux";
import { useRouter } from "next/navigation";
import { selectIsSigned } from "@/services/store/userSlice/userSlice";

const ClientHeaderBottom = () => {
  const { open } = useModal();
  const isSigned = useAppSelector(selectIsSigned);
  const user = useAppSelector((state) => state.user.user)
  const router = useRouter();

  const onRedirect = () => {
    if (isSigned) {
      router.push("/profile");
    } else {
      open("login");
    }
  };
  return (
    <div className={styles.bottom}>
      <CustomButton
        onClick={onRedirect}
        text={isSigned && user ? "👤 "+user?.full_name : "Вход"}
        icon={false}
        variant="white"
      />
      <ClientNavMenu />
    </div>
  );
};

export default ClientHeaderBottom;

"use client";
import { FC } from "react";
import styles from "./styles.module.scss";
import { IUserInfo } from "./types";
import { formatDate } from "@/shared/helpers/utils";
import CustomButton from "@/shared/ui/dynamicUi/customButton/CustomButton";
import { useAppDispatch } from "@/shared/hooks/useRedux";
import { logout } from "@/services/store/userSlice/userSlice";
import { useRouter } from "next/navigation";

const UserInfo: FC<IUserInfo> = ({ user, noLogout = false }) => {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const onLogout = () => {
    dispatch(logout());
    router.push("/");
  };
  return (
    <div className={styles.profileCard}>
      <h2 className={styles.profileCard__name}>{user.full_name}</h2>
      <p className={styles.profileCard__text}>
        <strong>Дата рождения:</strong> {formatDate(user.birth_date)}
      </p>
      <p className={styles.profileCard__text__mb}>
        <strong>Телефон:</strong> {user.phone}
      </p>
      {!noLogout ? <CustomButton onClick={onLogout} text="Выйти с аккаута" paddings="10px" />: null}
    </div>
  );
};

export default UserInfo;

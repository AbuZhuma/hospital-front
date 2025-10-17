"use client";

import React from "react";
import CustomPage from "@/features/customPage/CustomPage";
import CustomButton from "@/shared/ui/dynamicUi/customButton/CustomButton";
import { useAppDispatch, useAppSelector } from "@/shared/hooks/useRedux";
import { logout } from "@/services/store/staffSlice/staffSlice";
import styles from "./styles.module.scss";

const ProfilePage: React.FC = () => {
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.staff);

  const handleLogout = () => {
    dispatch(logout());
  };

  if (!user) {
    return (
      <CustomPage>
        <p className={styles.notFound}>Пользователь не найден</p>
      </CustomPage>
    );
  }

  return (
    <CustomPage noLink>
      <div className={styles.profileContainer}>
        <h2 className={styles.title}>Профиль сотрудника</h2>
        <div className={styles.infoBlock}>
          <p>
            <strong>Имя:</strong> {user.full_name}
          </p>
          <p>
            <strong>Роль:</strong> {user.role}
          </p>
        </div>
        <CustomButton onClick={handleLogout} text="Выйти с аккаунта" />
      </div>
    </CustomPage>
  );
};

export default ProfilePage;

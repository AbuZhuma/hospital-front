"use client";
import React, { useState } from "react";
import styles from "./styles.module.scss";
import CustomInput from "@/shared/ui/dynamicUi/customInput/CustomInput";
import CustomButton from "@/shared/ui/dynamicUi/customButton/CustomButton";
import { useAppDispatch } from "@/shared/hooks/useRedux";
import toast from "react-hot-toast";
import { loginStaff } from "@/services/store/staffSlice/utils";
import { useRouter } from "next/navigation";

const AdminLoginForm = () => {
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const dispatch = useAppDispatch();
  const router = useRouter();
  const [error, setError] = useState("");
  const handleLogin = async () => {
    if (!login || !password) {
      toast.error("Введите логин и пароль");
      return;
    }

    try {
      setLoading(true);
      const result = await dispatch(loginStaff({ login, password }));

      if (loginStaff.fulfilled.match(result)) {
        toast.success("Успешный вход!");
        router.push("/admin/order");
      } else {
        toast.error(result.payload || "Ошибка при входе");
      }
    } catch (err) {
      toast.error("Произошла ошибка при входе");
    } finally {
      setError("Не правельный пароль или логин");
      setLoading(false);
    }
  };

  return (
    <div className={styles.login}>
      <img className={styles.bgImage} src="/images/hero_bg.jpg" alt="Background" />
      <div className={styles.bgOverlay}></div>

      <div className={styles.form}>
        <img className={styles.logo} src="/images/logo_white.png" alt="Logo" />
        <p className={styles.title}>Вход</p>
        <p className={styles.error}>{error}</p>

        <div className={styles.inputs}>
          <CustomInput
            label="Логин*"
            type="text"
            value={login}
            setValue={setLogin}
            placeHolder="Введите ваш логин"
          />
          <CustomInput
            label="Пароль*"
            type="password"
            value={password}
            setValue={setPassword}
            placeHolder="Введите ваш пароль"
          />
        </div>

        <CustomButton
          variant="green"
          icon={false}
          text={loading ? "Входим..." : "Войти"}
          onClick={handleLogin}
        />
      </div>
    </div>
  );
};

export default AdminLoginForm;

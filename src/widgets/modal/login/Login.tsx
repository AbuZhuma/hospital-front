"use client";
import CustomInput from "@/shared/ui/dynamicUi/customInput/CustomInput";
import styles from "./styles.module.scss";
import { useState } from "react";
import CustomButton from "@/shared/ui/dynamicUi/customButton/CustomButton";

const Login = () => {
  const [value, setValue] = useState("");

  return (
    <div className={styles.login}>
      <div className={styles.inner}>
        <p className={styles.title}>Вход</p>
        <div className={styles.inputs}>
          <CustomInput
            label="Логин"
            type="text"
            placeHolder="Введите ваш логин"
            value={value}
            setValue={(val) => setValue(val)}
          />
          <CustomInput
            label="Пароль"
            type="text"
            placeHolder="Напишите свой пароль"
            value={value}
            setValue={(val) => setValue(val)}
          />
        </div>
        <CustomButton text="Вход" variant="green" icon={false} />
      </div>
    </div>
  );
};

export default Login;

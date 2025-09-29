"use client";
import CustomInput from "@/shared/ui/dynamicUi/customInput/CustomInput";
import styles from "./styles.module.scss";
import { useState } from "react";
import CustomButton from "@/shared/ui/dynamicUi/customButton/CustomButton";

const Register = () => {
  const [value, setValue] = useState("");

  return (
    <div className={styles.register}>
      <div className={styles.inner}>
        <p className={styles.title}>Регистрация</p>
        <div className={styles.inputs}>
          <CustomInput
            label="ФИО*"
            type="text"
            placeHolder="Введите вашу фамилию, имя"
            value={value}
            setValue={(val) => setValue(val)}
          />
          <div className={styles.one}>
            <CustomInput
              label="Дата рождения*"
              type="date"
              placeHolder=""
              value={value}
              setValue={(val) => setValue(val)}
            />
            <CustomInput
              label="Номер телефона*"
              type="text"
              placeHolder="+996 (___)___-___"
              value={value}
              setValue={(val) => setValue(val)}
            />
          </div>
          <CustomInput
            label="Придумайте пароль*"
            type="text"
            placeHolder="Максимум 4 символов"
            value={value}
            setValue={(val) => setValue(val)}
          />
        </div>
        <CustomButton text="Зарегестрироваться" variant="green" icon={false} />
      </div>
    </div>
  );
};

export default Register;

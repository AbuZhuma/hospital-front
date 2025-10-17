"use client";
import CustomInput from "@/shared/ui/dynamicUi/customInput/CustomInput";
import CustomButton from "@/shared/ui/dynamicUi/customButton/CustomButton";
import styles from "./styles.module.scss";
import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { useAppDispatch, useAppSelector } from "@/shared/hooks/useRedux";
import { useModal } from "@/shared/hooks/useModal";
import { registerUser } from "@/services/store/userSlice/utils";

const Register = () => {
  const dispatch = useAppDispatch();
  const { user, loading, error } = useAppSelector((state) => state.user);
  const { close } = useModal();
  const [fullName, setFullName] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = () => {
    if (!fullName || !birthDate || !phone || !password) {
      toast.error("Пожалуйста, заполните все поля");
      return;
    }

    dispatch(
      registerUser({
        full_name: fullName,
        birth_date: birthDate,
        phone,
        password
      })
    );
  };

  useEffect(() => {
    if (user) {
      toast.success(`Регистрация успешна! Добро пожаловать, ${user.full_name}`);
      setFullName("");
      setBirthDate("");
      setPhone("");
      setPassword("");
      close();
    }
  }, [user]);

  return (
    <div className={styles.register}>
      <div className={styles.inner}>
        <p className={styles.title}>Регистрация</p>
        <div className={styles.inputs}>
          <CustomInput
            label="ФИО*"
            type="text"
            placeHolder="Введите вашу фамилию, имя"
            value={fullName}
            setValue={setFullName}
          />
          <div className={styles.one}>
            <CustomInput
              label="Дата рождения*"
              type="date"
              placeHolder=""
              value={birthDate}
              setValue={setBirthDate}
            />
            <CustomInput
              label="Номер телефона*"
              type="text"
              placeHolder="+996 (___)___-___"
              value={phone}
              setValue={setPhone}
            />
          </div>
          <CustomInput
            label="Придумайте пароль*"
            type="text"
            placeHolder="Максимум 4 символов"
            value={password}
            setValue={setPassword}
          />
        </div>
        <CustomButton
          text={loading ? "Загрузка..." : "Зарегистрироваться"}
          variant="green"
          icon={false}
          onClick={handleRegister}
        />
      </div>
    </div>
  );
};

export default Register;

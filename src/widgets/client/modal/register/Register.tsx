"use client";
import CustomInput from "@/shared/ui/dynamicUi/customInput/CustomInput";
import CustomButton from "@/shared/ui/dynamicUi/customButton/CustomButton";
import styles from "./styles.module.scss";
import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { useAppDispatch, useAppSelector } from "@/shared/hooks/useRedux";
import { useModal } from "@/shared/hooks/useModal";
import { registerUser } from "@/services/store/userSlice/utils";
import { useIsAdminRoute } from "@/shared/hooks/useIsAdminRoute";
import { getAllPatients } from "@/services/store/patientSlice/utils";

const Register = () => {
  const dispatch = useAppDispatch();
  const { user, loading } = useAppSelector((state) => state.user);
  const { close } = useModal();

  const [fullName, setFullName] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const isAdminRoute = useIsAdminRoute();
  
  const handlePhoneChange = (value: string) => {
    let digits = value.replace(/\D/g, "");

    if (digits.startsWith("0")) digits = digits.slice(1);

    if (!digits.startsWith("996")) {
      digits = "996" + digits;
    }

    digits = digits.slice(0, 12);

    let formatted = "+996";
    if (digits.length > 3) {
      formatted += ` (${digits.slice(3, 6)}`;
    }
    if (digits.length >= 6) {
      formatted += `) ${digits.slice(6, 9)}`;
    }
    if (digits.length >= 9) {
      formatted += ` ${digits.slice(9, 12)}`;
    }

    setPhone(formatted);
  };

  const handleRegister = () => {
    if (!fullName || !birthDate || !phone || !password) {
      toast.error("Пожалуйста, заполните все поля");
      return;
    }

    const cleanPhone = phone.replace(/\D/g, "");

    dispatch(
      registerUser({
        full_name: fullName,
        birth_date: birthDate,
        phone: cleanPhone,
        password
      })
    );
    dispatch(getAllPatients())
  };

  useEffect(() => {
    if (user) {
      toast.success(isAdminRoute ? `Регистрация успешна! Пациента ${user.full_name} создан!` :`Регистрация успешна! Добро пожаловать, ${user.full_name}`);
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
        <p className={styles.title}>{isAdminRoute ? "Создание пациента" :"Регистрация"}</p>
        <div className={styles.inputs}>
          <CustomInput
            label="ФИО*"
            type="text"
            placeHolder={isAdminRoute ? "Введите фамилию, имя пациента" : "Введите вашу фамилию, имя"}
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
              placeHolder="+996 (___) ___ ___"
              value={phone}
              setValue={handlePhoneChange}
            />
          </div>
          <CustomInput
            label="Придумайте пароль*"
            type="password"
            placeHolder="Максимум 4 символов"
            value={password}
            setValue={setPassword}
          />
        </div>
        <CustomButton
          text={loading ? "Загрузка..." : (isAdminRoute ? "Создать пациента" : "Зарегистрироваться")}
          variant="green"
          icon={false}
          onClick={handleRegister}
        />
      </div>
    </div>
  );
};

export default Register;

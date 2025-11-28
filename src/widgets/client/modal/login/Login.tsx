"use client";
import CustomInput from "@/shared/ui/dynamicUi/customInput/CustomInput";
import styles from "./styles.module.scss";
import { useState, useEffect } from "react";
import CustomButton from "@/shared/ui/dynamicUi/customButton/CustomButton";
import { useAppDispatch, useAppSelector } from "@/shared/hooks/useRedux";
import toast from "react-hot-toast";
import { useModal } from "@/shared/hooks/useModal";
import { loginUser } from "@/services/store/userSlice/utils";
import { selectIsSigned } from "@/services/store/userSlice/userSlice";

const Login = () => {
  const dispatch = useAppDispatch();
  const { loading, user } = useAppSelector((state) => state.user);
  const isSigned = useAppSelector(selectIsSigned);
  const { close } = useModal();

  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  // 👉 автоформатирование под Кыргызстан
  const handlePhoneChange = (value: string) => {
    let digits = value.replace(/\D/g, "");

    // Убираем ведущий ноль
    if (digits.startsWith("0")) digits = digits.slice(1);

    // Добавляем +996, если его нет
    if (!digits.startsWith("996")) {
      digits = "996" + digits;
    }

    // Максимум 12 цифр (996 + 9)
    digits = digits.slice(0, 12);

    // Форматируем красиво
    let formatted = "+996";
    if (digits.length > 3) formatted += ` (${digits.slice(3, 6)}`;
    if (digits.length >= 6) formatted += `) ${digits.slice(6, 9)}`;
    if (digits.length >= 9) formatted += ` ${digits.slice(9, 12)}`;

    setPhone(formatted);
  };

  const handleLogin = () => {
    if (!phone || !password) {
      toast.error("Заполните все поля");
      return;
    }

    const cleanPhone = phone.replace(/\D/g, ""); // Отправляем только цифры
    dispatch(loginUser({ phone: cleanPhone, password }));
  };

  useEffect(() => {
    if (isSigned && !loading) {
      toast.success("Вы успешно вошли!");
      setPhone("");
      setPassword("");
      close();
    }
  }, [isSigned, loading]);

  return (
    <div className={styles.login}>
      <div className={styles.inner}>
        <p className={styles.title}>Вход</p>
        <div className={styles.inputs}>
          <CustomInput
            label="Номер телефона"
            type="text"
            placeHolder="+996 (___) ___ ___"
            value={phone}
            setValue={handlePhoneChange} 
          />
          <CustomInput
            label="Пароль"
            type="password"
            placeHolder="Напишите свой пароль"
            value={password}
            setValue={setPassword}
          />
        </div>
        <CustomButton
          text={loading ? "Входим..." : "Вход"}
          variant="green"
          icon={false}
          onClick={handleLogin}
        />
      </div>
    </div>
  );
};

export default Login;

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
  const { loading, error, user } = useAppSelector((state) => state.user);
  const isSigned = useAppSelector(selectIsSigned);
  const { close } = useModal();

  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (!phone || !password) {
      toast.error("Заполните все поля");
      return;
    }
    dispatch(loginUser({ phone, password }));
  };

  useEffect(() => {
    if (isSigned && !loading) {
      toast.success("Вы успешно вошли!");
      setPhone("");
      setPassword("");
      close();
    }
  }, [user, loading]);

  return (
    <div className={styles.login}>
      <div className={styles.inner}>
        <p className={styles.title}>Вход</p>
        <div className={styles.inputs}>
          <CustomInput
            label="Номер телефона"
            type="text"
            placeHolder="Введите номер телефона"
            value={phone}
            setValue={(val) => setPhone(val)}
          />
          <CustomInput
            label="Пароль"
            type="password"
            placeHolder="Напишите свой пароль"
            value={password}
            setValue={(val) => setPassword(val)}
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

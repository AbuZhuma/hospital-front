"use client";

import { useState } from "react";
import CustomInput from "@/shared/ui/dynamicUi/customInput/CustomInput";
import CustomSelector from "@/shared/ui/dynamicUi/customSelector/CustomSelector";
import { StaffRolesArray } from "@/shared/constants/staffRole";
import styles from "./styles.module.scss";
import CustomButton from "@/shared/ui/dynamicUi/customButton/CustomButton";
import { useAppDispatch } from "@/shared/hooks/useRedux";
import { createStaff } from "@/services/store/staffSlice/utils";
import toast from "react-hot-toast";

const CreateStuff = () => {
  const [formData, setFormData] = useState({
    full_name: "",
    login: "",
    role: "DOCTOR",
    password: ""
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const dispatch = useAppDispatch();

  const onChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value
    }));
    setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.full_name.trim()) newErrors.full_name = "Введите ФИО";
    if (!formData.login.trim()) newErrors.login = "Введите логин";
    else if (formData.login.length < 4) newErrors.login = "Логин слишком короткий";

    if (!formData.password.trim()) newErrors.password = "Введите пароль";
    else if (formData.password.length < 4) newErrors.password = "Пароль слишком короткий";

    if (!formData.role) newErrors.role = "Выберите роль";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const onCreate = async () => {
    if (!validate()) {
      toast.error("Проверьте правильность заполнения полей");
      return;
    }

    try {
      setLoading(true);
      await dispatch(createStaff(formData)).unwrap();
      toast.success("Сотрудник успешно создан!");
      setFormData({
        full_name: "",
        login: "",
        role: "DOCTOR",
        password: ""
      });
    } catch (err: any) {
      toast.error(err?.message || "Ошибка при создании сотрудника");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <p className={styles.title}>Создание сотрудника</p>
      <p>{errors ? errors[0] : null}</p>
      <CustomInput
        label="ФИО"
        placeHolder="Введите ФИО"
        value={formData.full_name}
        setValue={(v) => onChange("full_name", v)}
      />

      <CustomInput
        label="Логин"
        placeHolder="Придумайте логин"
        value={formData.login}
        setValue={(v) => onChange("login", v)}
      />

      <CustomInput
        label="Пароль"
        type="password"
        placeHolder="Придумайте пароль"
        value={formData.password}
        setValue={(v) => onChange("password", v)}
      />

      <CustomSelector
        title="Роль"
        options={StaffRolesArray}
        onSelect={(v) => onChange("role", v)}
      />

      <CustomButton
        onClick={onCreate}
        variant="green"
        text={loading ? "Создание..." : "Создать сотрудника"}
      />
    </div>
  );
};

export default CreateStuff;

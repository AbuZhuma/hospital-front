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
import { useModal } from "@/shared/hooks/useModal";

const CreateStuff = () => {
  const [formData, setFormData] = useState({
    full_name: "",
    login: "",
    role: "DOCTOR",
    password: "",
  });
  const [image, setImage] = useState<File | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const {close} = useModal()

  const dispatch = useAppDispatch();

  const onChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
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

      const fd = new FormData();
      fd.append("full_name", formData.full_name);
      fd.append("login", formData.login);
      fd.append("password", formData.password);
      fd.append("role", formData.role);
      if (image) fd.append("image", image);

      await dispatch(createStaff(fd)).unwrap();

      toast.success("Сотрудник успешно создан!");
      setFormData({
        full_name: "",
        login: "",
        role: "DOCTOR",
        password: "",
      });
      setImage(null);
      close()
    } catch (err: any) {
      toast.error(err || "Ошибка при создании сотрудника");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <p className={styles.title}>Создание сотрудника</p>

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

      {/* 🔽 Новое поле для картинки */}
      <div className={styles.fileInput}>
        <label htmlFor="staffImage">Фото сотрудника</label>
        <input
          id="staffImage"
          type="file"
          accept="image/*"
          onChange={(e) => {
            if (e.target.files && e.target.files[0]) {
              setImage(e.target.files[0]);
            }
          }}
        />
        {image && (
          <p className={styles.fileName}>Выбрано: {image.name}</p>
        )}
      </div>

      <CustomButton
        onClick={onCreate}
        variant="green"
        text={loading ? "Создание..." : "Создать сотрудника"}
      />
    </div>
  );
};

export default CreateStuff;

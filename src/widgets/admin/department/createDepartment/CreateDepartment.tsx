"use client";

import { useState } from "react";
import styles from "./styles.module.scss";
import CustomInput from "@/shared/ui/dynamicUi/customInput/CustomInput";
import CustomButton from "@/shared/ui/dynamicUi/customButton/CustomButton";
import { useAppDispatch, useAppSelector } from "@/shared/hooks/useRedux";
import { createDepartment } from "@/services/store/departmentSlice/utils";
import toast from "react-hot-toast";
import { useModal } from "@/shared/hooks/useModal";

const CreateDepartment = () => {
      const dispatch = useAppDispatch();
      const { loading, error } = useAppSelector((state) => state.department);
      const {close} = useModal()

      const [title, setTitle] = useState("");

      const handleSubmit = async (e: React.FormEvent) => {
            e.preventDefault();

            if (!title.trim()) return toast.error('Пожалуйста заполните поле "название"')

            await dispatch(createDepartment({ title }));
            setTitle("");
            toast.success('Отделение создано')
            close()
      };

      return (
            <div className={styles.wrapper}>
                  <form className={styles.form} onSubmit={handleSubmit}>
                        <h2 className={styles.title}>Создание отдела</h2>

                        <CustomInput
                              label="Название отдела"
                              value={title}
                              setValue={(val) => setTitle(val)}
                              placeHolder="Введите название..."
                        />

                        {error && <p className={styles.error}>{error}</p>}

                        <CustomButton
                              text={loading ? "Создание..." : "Создать отдел"}
                        />
                  </form>
            </div>
      );
};

export default CreateDepartment;

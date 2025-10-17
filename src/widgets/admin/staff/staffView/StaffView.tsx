"use client";
import { FC } from "react";
import styles from "./styles.module.scss";
import { Staff } from "@/services/types/staff";
import { StaffRolesSet } from "@/shared/constants/staffRole";
import { useAppDispatch } from "@/shared/hooks/useRedux";
import { deleteStaff } from "@/services/store/staffSlice/utils";
import toast from "react-hot-toast";

const StaffView: FC<{ el: Staff }> = ({ el }) => {
  const dispatch = useAppDispatch();

  const onDelete = async () => {
    const confirmed = window.confirm(`Удалить сотрудника "${el.full_name}"?`);
    if (!confirmed) return;

    try {
      await dispatch(deleteStaff(el.staff_id)).unwrap();
      toast.success("Сотрудник успешно удалён");
    } catch (err: any) {
      toast.error(err?.message || "Ошибка при удалении сотрудника");
    }
  };

  return (
    <div className={styles.staff}>
      <div className={styles.info}>
        <p className={styles._in}>
          <span>ФИО:</span> {el.full_name}
        </p>
        <p className={styles._in}>
          <span>Роль:</span> {StaffRolesSet[el.role]}
        </p>
      </div>

      <img onClick={onDelete} className={styles.delete} src="/icons/trash.svg" alt="Удалить" />
    </div>
  );
};

export default StaffView;

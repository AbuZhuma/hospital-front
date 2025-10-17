"use client";
import { FC, useState } from "react";
import { useAppDispatch } from "@/shared/hooks/useRedux";
import styles from "./styles.module.scss";
import { deleteSubservice } from "@/services/store/serviceSlice/utils";
import CustomButton from "@/shared/ui/dynamicUi/customButton/CustomButton";
import SubServiceForm from "../subServiceForm/SubServiceFor";
import { ISubServiceItem } from "./types";

const SubServiceItem: FC<ISubServiceItem> = ({ subservice }) => {
  const dispatch = useAppDispatch();
  const [isEditing, setIsEditing] = useState(false);

  const handleDelete = () => {
    if (confirm("Удалить подуслугу?")) {
      dispatch(deleteSubservice(subservice.sub_id));
    }
  };

  return (
    <div className={styles.subWrapper}>
      {isEditing ? (
        <SubServiceForm
          serviceId={subservice.service_id}
          subservice={subservice}
          onClose={() => setIsEditing(false)}
        />
      ) : (
        <>
          <div className={styles.info}>
            <p className={styles._one}>
              <span>Название:</span> {subservice.name}
            </p>
            <p className={styles._one}>
              <span>Время:</span> {subservice.duration} минут
            </p>
            <p className={styles._one}>
              <span>Цена:</span> {subservice.price} сом
            </p>
          </div>
          <div className={styles.actions}>
            <CustomButton
              variant="blue"
              onClick={() => setIsEditing(true)}
              text="Редактировать"
              paddings="9px"
            />
            <CustomButton
              variant="red_solid"
              onClick={handleDelete}
              text="Удалить"
              paddings="9px"
            />
          </div>
        </>
      )}
    </div>
  );
};

export default SubServiceItem;

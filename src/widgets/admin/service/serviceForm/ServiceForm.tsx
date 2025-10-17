"use client";
import { FC, useState } from "react";
import { useAppDispatch } from "@/shared/hooks/useRedux";
import CustomInput from "@/shared/ui/dynamicUi/customInput/CustomInput";
import CustomButton from "@/shared/ui/dynamicUi/customButton/CustomButton";
import styles from "./styles.module.scss";
import { createService, updateService } from "@/services/store/serviceSlice/utils";
import { IServiceForm } from "./types";

const ServiceForm: FC<IServiceForm> = ({ service, onClose }) => {
  const dispatch = useAppDispatch();
  const [name, setName] = useState(service?.name || "");

  const handleSubmit = () => {
    if (service) {
      dispatch(updateService({ serviceId: service.service_id, data: { name } }));
    } else {
      dispatch(createService({ name, subServices: [] }));
    }
    onClose();
  };

  return (
    <div className={styles.formWrapper}>
      <CustomInput paddings="8px 10px" label="Название услуги" value={name} setValue={setName} />
      <div className={styles.buttons}>
        <CustomButton paddings="9px" text="Сохранить" onClick={handleSubmit} />
        <CustomButton paddings="9px" text="Отмена" variant="white" onClick={onClose} />
      </div>
    </div>
  );
};

export default ServiceForm;

"use client";
import { FC, useState, useEffect } from "react";
import { useAppDispatch } from "@/shared/hooks/useRedux";
import CustomInput from "@/shared/ui/dynamicUi/customInput/CustomInput";
import CustomButton from "@/shared/ui/dynamicUi/customButton/CustomButton";
import styles from "./styles.module.scss";
import { createSubservice, updateSubservice } from "@/services/store/serviceSlice/utils";
import { ISubSerivceForm } from "./types";

const SubServiceForm: FC<ISubSerivceForm> = ({ serviceId, subservice, onClose }) => {
  const dispatch = useAppDispatch();
  const [name, setName] = useState(subservice?.name || "");
  const [duration, setDuration] = useState(subservice?.duration.toString() || "0");
  const [price, setPrice] = useState(subservice?.price.toString() || "0");

  const handleSubmit = () => {
    const data = {
      name,
      duration: Number(duration),
      price: Number(price)
    };

    if (subservice) {
      dispatch(updateSubservice({ subId: subservice.sub_id, data }));
    } else {
      dispatch(createSubservice({ serviceId, data }));
    }

    onClose();
  };

  useEffect(() => {
    if (subservice) {
      setName(subservice.name);
      setDuration(subservice.duration.toString());
      setPrice(subservice.price.toString());
    }
  }, [subservice]);

  return (
    <div className={styles.formWrapper}>
      <CustomInput paddings="9px" label="Название" value={name} setValue={setName} />
      <CustomInput paddings="9px" label="Время (минуты)" value={duration} setValue={setDuration} />
      <CustomInput paddings="9px" label="Цена (сом)" value={price} setValue={setPrice} />
      <div className={styles.buttons}>
        <CustomButton text="Сохранить" onClick={handleSubmit} />
        <CustomButton text="Отмена" variant="white" onClick={onClose} />
      </div>
    </div>
  );
};

export default SubServiceForm;

import CustomInput from "@/shared/ui/dynamicUi/customInput/CustomInput";
import styles from "./styles.module.scss";
import CustomButton from "@/shared/ui/dynamicUi/customButton/CustomButton";
import { useAppDispatch } from "@/shared/hooks/useRedux";
import { addAnamnez } from "@/services/store/appointmentSlice/utils";
import { FC, useState } from "react";
import { ICreateAnamnezForm } from "./types";
import toast from "react-hot-toast";

const CreateAnamnezForm: FC<ICreateAnamnezForm> = ({
  appointment,
  initialValue = "",
  setIsOpen,
  isOpen
}) => {
  const dispatch = useAppDispatch();
  const [value, setValue] = useState(initialValue);

  const createAnamnez = () => {
    if (!value) return toast.error("Заполните поле анамнеза");
    dispatch(addAnamnez({ appointmentId: appointment.appointment_id, text: value }));
    setIsOpen(false);
  };
  if (!isOpen) return null;
  return (
    <div className={styles.createForm}>
      <CustomInput
        textarea
        width="600px"
        height="50px"
        value={value}
        setValue={setValue}
        placeHolder="Введите анамнез"
      />
      <CustomButton
        onClick={createAnamnez}
        text={initialValue.length ? "Изменить" : "Добавить"}
        paddings="10px"
      />
    </div>
  );
};

export default CreateAnamnezForm;

"use client";
import { FC, useState } from "react";
import styles from "./styles.module.scss";
import { Appointment } from "@/services/types/booking";
import { IFormData } from "./types";
import Header from "./ui/header/Header";
import CustomButton from "@/shared/ui/dynamicUi/customButton/CustomButton";
import { useAppDispatch } from "@/shared/hooks/useRedux";
import { deleteAppointment, editAppointment } from "@/services/store/appointmentSlice/utils";
import { useModal } from "@/shared/hooks/useModal";
import Body from "./ui/body/Body";

const OrderViewEdit: FC<{ el: Appointment }> = ({ el }) => {
  const [open, setOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const dispatch = useAppDispatch();
  const modal = useModal();
  const [formData, setFormData] = useState<IFormData>({
    appointmentId: el.appointment_id,
    is_aproved: el.is_aproved || false,
    check: el.check || "",
    dvd: el.dvd || false,
    print: el.print || false
  });

  const handleChange = (field: keyof IFormData, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const onSave = () => {
    dispatch(editAppointment(formData));
  };

  const onCancel = () => {
    setEditMode(false);
  };

  const onDelete = () => {
    dispatch(deleteAppointment({ appointmentId: el.appointment_id }));
  };

  const onReshoulde = () => {
    modal.open("rescheduleAppointment", { appointment: el });
  };

  return (
    <div className={styles.orderView}>
      {el.isExtra && <div className={styles.extraFlag}></div>}

      <Header el={el} open={open} setOpen={setOpen} editMode={editMode} setEditMode={setEditMode} />

      {open && (
        <Body
          el={el}
          editMode={editMode}
          formData={formData}
          setFormData={setFormData}
          handleChange={handleChange}
        />
      )}
      <div className={styles.bottom_controller}>
        <div className={styles.btns}>
          {editMode ? (
            <>
              <CustomButton
                onClick={onSave}
                paddings="10px"
                icon={false}
                text="Сохранить"
                variant="green"
              />
              <CustomButton
                onClick={onCancel}
                paddings="10px"
                icon={false}
                text="Отменить"
                variant="blue"
              />
            </>
          ) : (
            <>
              <CustomButton
                onClick={onReshoulde}
                paddings="10px"
                icon={false}
                text="Перенести запись"
                variant="blue"
              />
              <CustomButton
                onClick={onDelete}
                paddings="10px"
                icon={false}
                text="Отменить запись"
                variant="red_solid"
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default OrderViewEdit;

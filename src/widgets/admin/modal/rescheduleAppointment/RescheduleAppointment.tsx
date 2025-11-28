"use client";
import React, { FC, useEffect, useState } from "react";
import { IRescheduleAppointment } from "./types";
import styles from "./styles.module.scss";
import { ChosenDateState } from "@/widgets/client/order/chooseDate/types";
import DateTime from "@/widgets/client/order/chooseDate/ui/dateTime/DateTime";
import CustomButton from "@/shared/ui/dynamicUi/customButton/CustomButton";
import { useAppDispatch } from "@/shared/hooks/useRedux";
import { setChoosed, setServiceId } from "@/services/store/appointmentSlice/appointmentSlice";
import { rescheduleAppointment } from "@/services/store/appointmentSlice/utils";
import { formatDate, getDateFrom } from "@/shared/helpers/utils";
import { useModal } from "@/shared/hooks/useModal";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

const RescheduleAppointment: FC<IRescheduleAppointment> = ({ appointment }) => {
  const [chosen, setChosen] = useState<ChosenDateState>({ date: null, time: null });
  const { close } = useModal();
  const dispatch = useAppDispatch();
  const router = useRouter()

  useEffect(() => {
    dispatch(
      setServiceId({ service_id: appointment.service_id, sub_services: appointment.subservices })
    );
    dispatch(setChoosed(appointment.subservices));
  }, []);

  const onReschedule = () => {
    dispatch(
      rescheduleAppointment({
        appointmentId: appointment.appointment_id,
        startTime: getDateFrom(chosen)
      })
    );
    close();
    toast.success("Запись перенесена!");
    router.push('/admin/order/'+appointment.appointment_id)
  };
  return (
    <div className={styles.container}>
      <DateTime state={chosen} setState={setChosen} />
      <CustomButton onClick={onReschedule} text="Перенести" variant="blue" />
    </div>
  );
};

export default RescheduleAppointment;

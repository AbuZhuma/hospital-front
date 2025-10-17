"use client";
import { useOrderTabsMethods } from "@/shared/hooks/useOrderTabsMethods";
import StageView from "@/shared/ui/dynamicUi/stageView/StageView";
import styles from "./styles.module.scss";
import CustomButton from "@/shared/ui/dynamicUi/customButton/CustomButton";
import SubServiceList from "@/widgets/admin/service/subServiceList/SubServiceList";
import { useModal } from "@/shared/hooks/useModal";
import { useAppDispatch, useAppSelector } from "@/shared/hooks/useRedux";
import { useState, useMemo } from "react";
import { bookAppointment } from "@/services/store/appointmentSlice/utils";
import toast from "react-hot-toast";
import { clear } from "@/services/store/appointmentSlice/appointmentSlice";
import { useRouter } from "next/navigation";
import { selectIsSigned } from "@/services/store/userSlice/userSlice";
import { getMe } from "@/services/store/userSlice/utils";
import { getDateFrom, getTotalTime } from "@/shared/helpers/utils";
import { ChosenDateState } from "./types";
import DateTime from "./ui/dateTime/DateTime";

const ChooseDate = () => {
  const { back } = useOrderTabsMethods();
  const { open } = useModal();
  const [chosen, setChosen] = useState<ChosenDateState>({ date: null, time: null });
  const { user } = useAppSelector((state) => state.user);
  const { service_id, choosed_sub_services } = useAppSelector((state) => state.appointments);
  const isSigned = useAppSelector(selectIsSigned);
  const subServices = useAppSelector((state) => state.appointments.choosed_sub_services);
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { set } = useOrderTabsMethods();

  const onSubmit = async () => {
    if (!isSigned || !user || !service_id) {
      open("register");
      return;
    }

    if (!chosen.date || !chosen.time) {
      toast.error("Пожалуйста, выберите дату и время");
      return;
    }

    const startTime = getDateFrom(chosen);
    const formData = {
      serviceId: service_id,
      subserviceIds: choosed_sub_services.map((s) => s.sub_id),
      startTime: startTime,
      patientId: user?.patient_id,
      isExtra: false
    };
    try {
      await dispatch(bookAppointment(formData)).unwrap();
      toast.success("Запись успешна");
      dispatch(clear());
      dispatch(getMe());
      set("service");
      router.push("/profile");
    } catch (err: any) {
      toast.error(err?.message || "Ошибка при записи");
    }
  };

  const totalPrice = useMemo(() => {
    return getTotalTime(subServices);
  }, [subServices]);

  return (
    <div className={styles.container}>
      <StageView stage={2} />

      <DateTime state={chosen} setState={setChosen} />

      <div style={{ margin: "12px 0" }}>
        <CustomButton onClick={onSubmit} icon text="Записаться на процедуру" variant="green" />
      </div>

      <div className={styles.bottom}>
        <p className={styles.title}>Список вами выбранных процедур</p>

        <div className={styles.head}>
          <p className={styles.add} onClick={back}>
            Добавить процедуру
          </p>
          <p className={styles.gray}>*Вы можете удалить из списка процедуру, нажав на корзину</p>
        </div>

        <div className={styles.serviceList}>
          <SubServiceList variant="delete" sub_services={subServices} />

          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <p className={styles.totalPrice}>
              Итого: <span>{totalPrice} сом</span>
            </p>
            <div>
              <b>Выбрано:</b> {chosen.date ? chosen.date.toLocaleDateString() : "дата не выбрана"}{" "}
              {chosen.time ? `в ${chosen.time}` : ""}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChooseDate;

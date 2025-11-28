"use client";
import { setServiceId } from "@/services/store/appointmentSlice/appointmentSlice";
import { useAppDispatch, useAppSelector } from "@/shared/hooks/useRedux";
import CustomSelector from "@/shared/ui/dynamicUi/customSelector/CustomSelector";
import SubServiceList from "@/widgets/admin/service/subServiceList/SubServiceList";
import DateTime from "@/widgets/client/order/chooseDate/ui/dateTime/DateTime";
import { ChosenDateState } from "@/widgets/client/order/chooseDate/types";
import React, { useEffect, useMemo, useState } from "react";
import styles from "./styles.module.scss";
import CustomButton from "@/shared/ui/dynamicUi/customButton/CustomButton";
import { bookAppointment } from "@/services/store/appointmentSlice/utils";
import { getDateFrom, getSubIds } from "@/shared/helpers/utils";
import { useRouter } from "next/navigation";
import { useModal } from "@/shared/hooks/useModal";

const CreateForm = () => {
  const [date, setDate] = useState<ChosenDateState>({ date: null, time: "" });
  const [isExtra, setIsExtra] = useState(false);
  const [patientId, setPatiendId] = useState<number>(0);
  const { services } = useAppSelector((state) => state.service);
  const { service_id, sub_services, choosed_sub_services } = useAppSelector(
    (state) => state.appointments
  );
  const { patients } = useAppSelector((state) => state.patients);
  const dispatch = useAppDispatch();
  const {open} = useModal()
  const router = useRouter()

  const { mapa, arr } = useMemo(() => {
    const mapa = new Map();
    const arr = [];
    for (let i = 0; i < patients.length; i++) {
      arr.push(patients[i].phone);
      mapa.set(patients[i].phone, patients[i].patient_id);
    }
    return { mapa, arr };
  }, [patients]);

  const serviceTitles = useMemo(() => {
    return (
      services?.reduce<string[]>((acc, el) => {
        acc.push(el.name);
        return acc;
      }, []) ?? []
    );
  }, [services]);

  const onSeletService = (v: string) => {
    const service = services?.find((el) => el.name === v);
    if (service) {
      dispatch(setServiceId({ service_id: service.service_id, sub_services: service.subServices }));
    }
  };
  const onExtra = (v: string) => {
    setIsExtra(v === "Экстренная запись");
  };

  const onSelectPatient = (name: string) => {
    setPatiendId(+mapa.get(name));
  };

  const onCreate = () => {
    if (!patientId || !service_id) return;
    const formData = {
      serviceId: service_id,
      subserviceIds: getSubIds(choosed_sub_services),
      startTime: getDateFrom(date),
      patientId: patientId,
      isExtra: isExtra
    };

    dispatch(bookAppointment(formData));
    router.push('/admin/order/')
  };

  return (
    <div className={styles.form}>
      <div className={styles.param}>
        <p className={styles._title}>Выберите услугу:</p>
        <div className={styles.selects}>
          <CustomSelector
            title="Выберите услугу"
            options={serviceTitles}
            onSelect={onSeletService}
          />
          <CustomSelector title="Обычная запись" options={["Обычная запись", "Экстренная запись"]} onSelect={onExtra} />
          <CustomSelector
            width="250px"
            search
            title="Пациент"
            options={arr}
            onSelect={onSelectPatient}
          />
          <CustomButton text="Создать пациента" onClick={() => open("register")}/>
        </div>
      </div>
      {service_id && patientId ? (
        <div className={styles.param}>
          <p className={styles._title}>Выберите под услуги:</p>
          <SubServiceList sub_services={sub_services} />
        </div>
      ) : null}
      {service_id && patientId && choosed_sub_services.length ? (
        <div className={styles.param}>
          <p className={styles._title}>Выберите дату и время:</p>
          <DateTime state={date} setState={setDate} />
        </div>
      ) : null}
      {date.date && date.time?.length ? (
        <CustomButton onClick={onCreate} text="Создать запись" />
      ) : null}
    </div>
  );
};

export default CreateForm;

"use client";
import CustomPage from "@/features/customPage/CustomPage";
import styles from "./styles.module.scss";
import OrderView from "@/widgets/client/order/orderView/OrderView";
import { useParams } from "next/navigation";
import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/shared/hooks/useRedux";
import { getAppointmentsById } from "@/services/store/appointmentSlice/utils";

const Page = () => {
  const id = useParams();
  const appointment = useAppSelector((state) => state.appointments.selected);
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (!id) return;
    dispatch(getAppointmentsById({ appointmentId: Number(id.id) }));
  }, [id]);

  return (
    <CustomPage backTitle="Назад к заявкам" link="/admin/order" title="Запись перенесена">
      <div className={styles.container}>
        {appointment ? <OrderView appointment={appointment} /> : null}
      </div>
    </CustomPage>
  );
};

export default Page;

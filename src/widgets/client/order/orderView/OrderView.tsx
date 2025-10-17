import { FC, useMemo } from "react";
import styles from "./styles.module.scss";
import { IOrderView } from "./types";
import { formatDate } from "@/shared/helpers/utils";
import CustomButton from "@/shared/ui/dynamicUi/customButton/CustomButton";
import { useAppDispatch, useAppSelector } from "@/shared/hooks/useRedux";
import { deleteAppointment } from "@/services/store/appointmentSlice/utils";
import { useRouter } from "next/navigation";
import { setUserAppointments } from "@/services/store/userSlice/userSlice";

const OrderView: FC<IOrderView> = ({ appointment }) => {
  const totalPrice = useMemo(() => {
    return appointment.subservices.reduce((acc, el) => acc + (el.price || 0), 0);
  }, [appointment]);

  const dispatch = useAppDispatch();
  const appointments = useAppSelector((state) => state.user.user?.appointments);
  const router = useRouter();

  const onDelete = () => {
    dispatch(deleteAppointment({ appointmentId: appointment.appointment_id }));
    const filtered = appointments?.filter((el) => el.appointment_id !== appointment.appointment_id);
    dispatch(setUserAppointments(filtered));
    router.push("/profile");
  };

  return (
    <div className={styles.orderView}>
      <h2 className={styles.title}>{appointment.patient.full_name}</h2>
      <div className={styles.row}>
        <p>Год рождения:</p>
        <span>{appointment.patient.birth_date}</span>
      </div>
      <div className={styles.row}>
        <p>Номер телефона:</p>
        <span>{appointment.patient.phone}</span>
      </div>
      <hr />
      <div className={styles.col}>
        <p>Время записи:</p>
        <span>{formatDate(appointment.start_time)}</span>
      </div>
      <p className={styles.serviceTitle}>Выбранная процедура</p>
      <div className={styles.services}>
        {appointment.subservices.map((el, i) => (
          <div className={styles.oneSerice} key={i}>
            <p>{el.name}</p>
            <div className={styles._left}>
              <p>{el.duration}</p>
              <p>{el.price}</p>
            </div>
          </div>
        ))}
        <p className={styles.totalPrice}>
          Итого: <span>{totalPrice}</span>
        </p>
      </div>
      <div className={styles.col}>
        <p>Адрес</p>
        <span>Манаса 23</span>
      </div>
      <hr />
      <div className={styles.bottom}>
        <CustomButton onClick={onDelete} text="Отменить запись" variant="red_solid" icon={false} />
      </div>
    </div>
  );
};

export default OrderView;

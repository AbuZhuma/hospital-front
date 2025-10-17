"use client";
import CustomPage from "@/features/customPage/CustomPage";
import { useAppSelector } from "@/shared/hooks/useRedux";
import styles from "./styles.module.scss";
import ClientAppointmentsList from "@/widgets/client/profile/appointmentList/ClientAppointmentsList";
import UserInfo from "@/widgets/client/profile/userInfo/UserInfo";

const ProfilePage = () => {
  const user = useAppSelector((store) => store.user.user);

  if (!user) return <CustomPage noLink>Загрузка...</CustomPage>;
  return (
    <CustomPage noLink>
      <div className={styles.profile}>
        <UserInfo user={user} />
        <div className={styles.appointments}>
          <p className={styles.title}>Ваши записи</p>
          <ClientAppointmentsList appointments={user.appointments} />
        </div>
      </div>
    </CustomPage>
  );
};

export default ProfilePage;

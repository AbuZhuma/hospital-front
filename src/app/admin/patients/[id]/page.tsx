"use client";

import { useEffect, useState } from "react";
import CustomPage from "@/features/customPage/CustomPage";
import { useParams } from "next/navigation";
import { PatientsApi } from "@/services/api/patientsApi";
import UserInfo from "@/widgets/client/profile/userInfo/UserInfo";
import ClientAppointmentsList from "@/widgets/client/profile/appointmentList/ClientAppointmentsList";
import styles from "./styles.module.scss";

const PatientProfilePage = () => {
  const { id } = useParams<{ id: string }>();
  const [user, setUser] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    const fetchUser = async () => {
      try {
        setLoading(true);
        const response = await PatientsApi.getOne(Number(id));
        
        setUser(response.data);
      } catch (err: any) {
        console.error(err);
        setError("Не удалось загрузить данные пациента");
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [id]);

  if (loading) return <CustomPage noLink>Загрузка...</CustomPage>;
  if (error) return <CustomPage noLink>{error}</CustomPage>;
  if (!user) return <CustomPage noLink>Пациент не найден</CustomPage>;

  return (
    <CustomPage noLink>
      <div className={styles.profile}>
        <UserInfo user={user} noLogout />

        <div className={styles.appointments}>
          <p className={styles.title}>Записи пациента</p>
          {user.appointments?.length ? (
            <ClientAppointmentsList appointments={user.appointments} />
          ) : (
            <p className={styles.empty}>Нет записей</p>
          )}
        </div>
      </div>
    </CustomPage>
  );
};

export default PatientProfilePage;

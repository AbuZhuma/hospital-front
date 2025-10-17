"use client";
import { useState } from "react";
import { useAppDispatch, useAppSelector } from "@/shared/hooks/useRedux";
import CustomPage from "@/features/customPage/CustomPage";
import styles from "./styles.module.scss";
import ServiceForm from "@/widgets/admin/service/serviceForm/ServiceForm";
import ServiceItem from "@/widgets/admin/service/serviceItem/ServiceItem";
import CustomButton from "@/shared/ui/dynamicUi/customButton/CustomButton";

const ServicesPage = () => {
  const dispatch = useAppDispatch();
  const { services, loading, error } = useAppSelector((state) => state.service);
  const [showForm, setShowForm] = useState(false);
  const [active, setActive] = useState(0);

  return (
    <CustomPage noLink title="Настройка услуг">
      <div className={styles.header}>
        <button className={styles.addButton} onClick={() => setShowForm(true)}>
          Добавить услугу
        </button>
        {services?.map((el, i) => (
          <CustomButton
            key={i}
            paddings="9px"
            onClick={() => setActive(el.service_id)}
            text={el.name}
          />
        ))}
      </div>

      {showForm && <ServiceForm onClose={() => setShowForm(false)} />}

      {loading && <p>Загрузка...</p>}
      {error && <p className={styles.error}>{error}</p>}

      <div className={styles.servicesList}>
        {services?.map((service) => (
          <ServiceItem active={active} key={service.service_id} service={service} />
        ))}
      </div>
    </CustomPage>
  );
};

export default ServicesPage;

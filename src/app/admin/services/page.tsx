"use client";
import { useEffect, useState } from "react";
import { useAppSelector } from "@/shared/hooks/useRedux";
import CustomPage from "@/features/customPage/CustomPage";
import styles from "./styles.module.scss";
import ServiceForm from "@/widgets/admin/service/serviceForm/ServiceForm";
import ServiceItem from "@/widgets/admin/service/serviceItem/ServiceItem";
import CustomButton from "@/shared/ui/dynamicUi/customButton/CustomButton";

const ServicesPage = () => {
  const { services, loading, error } = useAppSelector((state) => state.service);
  const [showForm, setShowForm] = useState(false);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (services?.length) {
      setActive(services[0].service_id);
    }
  }, [services]);

  // 🔥 автоскролл к активной кнопке
  useEffect(() => {
    const activeBtn = document.querySelector(`[data-id="${active}"]`);
    activeBtn?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  }, [active]);

  return (
    <CustomPage noLink title="Настройка услуг">
      <div className={styles.header}>

        <div className={styles.scrollButtons}>
          <CustomButton
            paddings="9px"
            onClick={() => setShowForm(true)}
            text={"Добавить услугу"}
          />
          {services?.length ? (
            services.map((el) => (
              <CustomButton
                key={el.service_id}
                data-id={el.service_id}
                paddings="9px"
                variant={el.service_id === active ? "blue" : "white"}
                onClick={() => setActive(el.service_id)}
                text={el.name}
              />
            ))
          ) : (
            <p>Услуг еще нет</p>
          )}
        </div>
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

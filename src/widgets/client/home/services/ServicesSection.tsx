import styles from "./styles.module.scss";
import ServiceType from "./ui/service_type/ServiceType";

const ServicesSection = () => {
  return (
    <div className={styles.services}>
      <p className={styles._title}>Запись на услугу</p>
      <p className={styles._desc}>
        Мы предлагаем онлайн-запись, обеспечивая экономию времени и комфортное планирование визита
      </p>
      <div className={styles.service_list}>
        <ServiceType icon="/icons/КТ_Icon.svg" text="Компьютерная томография" />
        <ServiceType
          icon="/icons/МРТ_Icon.svg"
          text="Магнитно-резонансная томография"
        />
        <ServiceType
          icon="/icons/МСКТ_Icon.svg"
          text="Мультиспиральная компьютерная томография"
        />
      </div>
    </div>
  );
};

export default ServicesSection;

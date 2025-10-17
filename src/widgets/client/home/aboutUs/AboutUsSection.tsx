import styles from "./styles.module.scss";
import AboutUsStat from "./ui/one_stat/AboutUsStat";

const AboutUsSection = () => {
  return (
    <div className={styles.about_us} id="about_us">
      <div>
        <p className={styles._title}>О нас</p>
        <p className={styles._desc}>
          Национальный госпиталь при Министерстве Здравоохранения Кыргызской Республики – это
          крупнейшее многопрофильное лечебно-профилактическое учреждение Кыргызской Республики
        </p>
        <div className={styles.statistics}>
          <AboutUsStat text="1700" subText="специалистов" variant="white" />
          <AboutUsStat text="115К +" subText="пациентов ежегодно" variant="white" />
          <AboutUsStat text="35 +" subText="отделений" variant="white" />
          <AboutUsStat text="О госпитале" variant="green" />
        </div>
      </div>
    </div>
  );
};

export default AboutUsSection;

import styles from "./styles.module.scss";
import OneCompany from "./ui/one_company/OneCompany";

const TrustSection = () => {
  const template = new Array(20).fill({ icon: "/images/company.png" });
  return (
    <div className={styles.wrapper}>
      <div className={styles.trust}>
        <img src="/images/wave4.png" className={styles.bg} alt="" />
        <p className={styles.title}>Нам доверяют наши клиенты и партнеры</p>
        <div className={styles.companys_list}>
          {template.map((el, i) => (
            <OneCompany icon={el.icon} key={i} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default TrustSection;

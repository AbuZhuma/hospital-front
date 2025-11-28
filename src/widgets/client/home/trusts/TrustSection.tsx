import styles from "./styles.module.scss";
import OneCompany from "./ui/one_company/OneCompany";

const TrustSection = () => {
  const template = [
    { icon: "/images/aibolit.svg" },
    { icon: "/images/company.png" },
    { icon: "/images/image 10.svg" },
    { icon: "/images/image 11.svg" },
    { icon: "/images/image 12.svg" },
    { icon: "/images/image 13.svg" },
    { icon: "/images/image 15.svg" },
    { icon: "/images/image 17.svg" },
    { icon: "/images/image 19.svg" },
    { icon: "/images/image 20.svg" },
    { icon: "/images/image 21.svg" },
    { icon: "/images/image-removebg-preview 1.svg" },
    { icon: "/images/Pica-enhance-20250111113701 1.svg" },
    { icon: "/images/Pica-enhance-20250111112910 1.svg" },
    { icon: "/images/snapedit_1736572563003 1.svg" },
    { icon: "/images/snapedit_1736573064176 1.svg" },
  ];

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

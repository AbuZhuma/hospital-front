"use client";
import CustomButton from "@/shared/ui/dynamicUi/customButton/CustomButton";
import styles from "./styles.module.scss";
import OneNews from "./ui/one_news/OneNews";
import Link from "next/link";

const TrendNewSection = () => {
  const template = new Array(4).fill({
    img: "/images/trend.png",
    desc: "Готов ли Минздрав к возможному появлению оспы обезьян в Кыргызстане",
    date: "4 сентября 2024"
  });

  return (
    <div className={styles.trends}>
      <div className={styles.inner}>
        <div className={styles.head}>
          <p className={styles._title}>Актуальные новости</p>
          <Link href="/page/news">
            <CustomButton icon text="Смотреть все новости" variant="white" />
          </Link>
        </div>
        <div className={styles.trend_list}>
          {template.map((el, i) => (
            <OneNews {...el} key={i} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default TrendNewSection;

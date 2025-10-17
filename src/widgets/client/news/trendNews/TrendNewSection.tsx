"use client";
import CustomButton from "@/shared/ui/dynamicUi/customButton/CustomButton";
import styles from "./styles.module.scss";
import OneNews from "../oneNews/OneNews";
import Link from "next/link";
import { useAppSelector } from "@/shared/hooks/useRedux";

const TrendNewSection = () => {
  const { news } = useAppSelector((state) => state.news);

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
          {news?.map((el, i) => (
            <OneNews news={el} key={i} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default TrendNewSection;

"use client";
import OneNews from "@/widgets/client/news/oneNews/OneNews";
import styles from "./styles.module.scss";
import { useAppSelector } from "@/shared/hooks/useRedux";

const NewsList = () => {
  const { news } = useAppSelector((state) => state.news);

  return (
    <div className={styles.list}>
      {news?.length ? news.map((el, i) => <OneNews news={el} key={i} />) : <p>Новостей нету</p>}
    </div>
  );
};

export default NewsList;

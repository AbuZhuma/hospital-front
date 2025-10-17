import React from "react";
import styles from "./styles.module.scss";
import { News } from "@/services/types/news";
import { publicBackendUrl } from "@/shared/constants/url";
import { formatDate } from "@/shared/helpers/utils";

interface NewsViewProps {
  news: News;
}

const NewsView: React.FC<NewsViewProps> = ({ news }) => {
  return (
    <div className={styles.infoWrapper}>
      <div className={styles.content}>
        <div className={styles.head}>
          <h2 className={styles.title}>{news.title}</h2>
          <p className={styles.date}>Опубликовано: {formatDate(news.createdAt)}</p>
        </div>
        {news.imageUrl && (
          <img
            src={`${publicBackendUrl}${news.imageUrl}`}
            alt={news.title}
            className={styles.image}
          />
        )}
        <p className={styles.text}>{news.text}</p>
      </div>
    </div>
  );
};

export default NewsView;

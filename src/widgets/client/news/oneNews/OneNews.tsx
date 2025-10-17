import { FC } from "react";
import styles from "./styles.module.scss";
import { IOneNews } from "./types";
import { publicBackendUrl } from "@/shared/constants/url";
import { formatDate } from "@/shared/helpers/utils";
import Link from "next/link";

const OneNews: FC<IOneNews> = ({ news }) => {
  return (
    <div className={styles.one}>
      <div className={styles.imageWrapper}>
        <img className={styles.img} src={`${publicBackendUrl}${news.imageUrl}`} alt={news.title} />
      </div>
      <div className={styles.content}>
        <p className={styles.desc}>{news.title}</p>
        <div className={styles.bottom}>
          <p className={styles.date}>{formatDate(news.createdAt)}</p>
          <Link href={`/news/${news.id}`} className={styles.btn}>
            Читать
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OneNews;

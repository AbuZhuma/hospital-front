"use client"
import { FC } from "react";
import styles from "./styles.module.scss";
import { IOneNews } from "./types";
import { publicBackendUrl } from "@/shared/constants/url";
import { formatDate } from "@/shared/helpers/utils";
import Link from "next/link";
import { useAppDispatch } from "@/shared/hooks/useRedux";
import { deleteNews } from "@/services/store/newSlice/utils";
import toast from "react-hot-toast";
import CustomButton from "@/shared/ui/dynamicUi/customButton/CustomButton";
import { useIsAdminRoute } from "@/shared/hooks/useIsAdminRoute";

const OneNews: FC<IOneNews> = ({ news }) => {
  const dispatch = useAppDispatch()
  const isAdmin = useIsAdminRoute()
  const onDelete = async () => {
    dispatch(deleteNews(news.id))
    toast.success("Новость удалена")
  }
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
          {isAdmin ? <button onClick={onDelete} className={`${styles.btn} ${styles.delete}`}>Удалить</button> : null}
        </div>
      </div>
    </div>
  );
};

export default OneNews;

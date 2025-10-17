import Link from "next/link";
import styles from "./notfound.module.scss";

const NotFound = () => {
  return (
    <div className={styles.notfound}>
      <p className={styles.head}>404</p>
      <p className={styles.title}>Страница не найдена</p>
      <p className={styles.subText}>
        Видимо эта страница пока не доступна, перейдите на главную страницу
      </p>
      <Link href={"/"}>
        <button className={styles.btn}>На главную</button>
      </Link>
    </div>
  );
};

export default NotFound;

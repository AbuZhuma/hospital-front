import styles from "./styles.module.scss";

const ChooseTime = () => {
  return (
    <div className={styles.container}>
      <div className={styles.head}>
        <div className={styles.setting}>
          <div className={`${styles.round} ${styles.green}`}></div>
          <p>- Есть свободное время</p>
        </div>
        <div className={styles.setting}>
          <div className={`${styles.round} ${styles.red}`}></div>
          <p>- Нет свободного времени</p>
        </div>
      </div>
      <hr />
      <p className={styles.p}>Выберите одно свободное время в этот день</p>
      <div className={styles.bottom}>
        <div className={styles.oneTime}>10:00</div>
        <div className={styles.oneTime}>10:00</div>
      </div>
    </div>
  );
};

export default ChooseTime;

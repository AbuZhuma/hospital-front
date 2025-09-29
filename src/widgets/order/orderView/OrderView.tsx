import { FC } from "react";
import styles from "./styles.module.scss";
import { IOrderView } from "./types";

const OrderView: FC<IOrderView> = ({
  name,
  date,
  phone,
  orderTime,
  choosedServices,
  totalPrice,
  adress
}) => {
  return (
    <div className={styles.orderView}>
      <h2 className={styles.title}>{name}</h2>
      <div className={styles.row}>
        <p>Год рождения:</p>
        <span>{date}</span>
      </div>
      <div className={styles.row}>
        <p>Номер телефона:</p>
        <span>{phone}</span>
      </div>
      <hr />
      <div className={styles.col}>
        <p>Время записи:</p>
        <span>{orderTime}</span>
      </div>
      <p className={styles.serviceTitle}>Выбранная процедура</p>
      <div className={styles.services}>
        {choosedServices.map((el, i) => (
          <div className={styles.oneSerice} key={i}>
            <p>{el.title}</p>
            <div className={styles._left}>
              <p>{el.time}</p>
              <p>{el.price}</p>
            </div>
          </div>
        ))}
        <p className={styles.totalPrice}>
          Итого: <span>{totalPrice}</span>
        </p>
      </div>
      <div className={styles.col}>
        <p>Адрес</p>
        <span>{adress}</span>
      </div>
      <hr />
    </div>
  );
};

export default OrderView;

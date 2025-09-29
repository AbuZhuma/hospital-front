import OneSubService from "../oneSubService/OneSubService";
import styles from "./styles.module.scss";

const SubServiceList = () => {
  const mock = [
    { title: "КТ носовых пазух", time: 60, price: 1200 },
    { title: "КТ носовых пазух", time: 60, price: 1200 }
  ];
  return (
    <div className={styles.list}>
      {mock.map((el, i) => (
        <OneSubService key={i} {...el} />
      ))}
    </div>
  );
};

export default SubServiceList;

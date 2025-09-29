import { serviceTypes } from "@/shared/constants/services";
import styles from "./styles.module.scss";
import OneService from "./ui/oneService/OneService";
import { useOrderTabsMethods } from "@/shared/hooks/useOrderTabsMethods";

const ChooseService = () => {
  const { set } = useOrderTabsMethods();
  return (
    <div className={styles.order}>
      {serviceTypes.map((el, i) => (
        <OneService onClick={() => set(el.title, "subService")} title={el.title} key={i} />
      ))}
    </div>
  );
};

export default ChooseService;

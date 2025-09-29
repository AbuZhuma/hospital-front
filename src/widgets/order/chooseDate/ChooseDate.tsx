import { useOrderTabsMethods } from "@/shared/hooks/useOrderTabsMethods";
import StageView from "../chooseSubService/ui/stageView/StageView";
import styles from "./styles.module.scss";
import SubServiceList from "./subServiceList/SubServiceList";
import CustomButton from "@/shared/ui/dynamicUi/customButton/CustomButton";
import CustomDate from "@/shared/ui/customDate/CustomDate";
import ChooseTime from "../chooseTime/ChooseTime";

const ChooseDate = () => {
  const { back } = useOrderTabsMethods();
  return (
    <div className={styles.container}>
      <StageView stage={2} />
      <div className={styles.top}>
        <CustomDate />
        <ChooseTime />
      </div>
      <CustomButton onClick={() => {}} icon text="Записаться на процедуру" variant="green" />
      <div className={styles.bottom}>
        <p className={styles.title}>Список вами выбранных процедур</p>
        <div className={styles.head}>
          <p className={styles.add} onClick={back}>
            Добавить процедуру
          </p>
          <p className={styles.gray}>*Вы можете удалить из списка процедуру, нажав на корзину</p>
        </div>
        <div className={styles.serviceList}>
          <SubServiceList />
          <p className={styles.totalPrice}>
            Итого: <span>2200 сом</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ChooseDate;

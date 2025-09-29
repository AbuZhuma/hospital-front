import styles from "./styles.module.scss";
import StageView from "./ui/stageView/StageView";
import SubServiceList from "./ui/subServiceList/SubServiceList";
import CustomButton from "@/shared/ui/dynamicUi/customButton/CustomButton";
import { useModal } from "@/shared/hooks/useModal";
import { useOrderTabsMethods } from "@/shared/hooks/useOrderTabsMethods";

const ChooseSubService = () => {
  const { open } = useModal();
  const { set } = useOrderTabsMethods();

  return (
    <div className={styles.main}>
      <StageView stage={1} />
      <div className={styles.container}>
        <div className={styles._top}>
          <p onClick={() => open("contraindication")} className={styles._negativeSimptoms}>
            Основные противопоказания
          </p>
          <p className={styles._help}>*Выберите необходимую процедуру, нажав на галочку</p>
        </div>
        <SubServiceList />
        <CustomButton
          onClick={() => set("Выбрать дату и время", "date")}
          icon
          text="Выбрать дату и время"
          variant="green"
        />
      </div>
    </div>
  );
};

export default ChooseSubService;

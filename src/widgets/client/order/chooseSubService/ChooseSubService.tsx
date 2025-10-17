import styles from "./styles.module.scss";
import StageView from "../../../../shared/ui/dynamicUi/stageView/StageView";
import SubServiceList from "../../../admin/service/subServiceList/SubServiceList";
import CustomButton from "@/shared/ui/dynamicUi/customButton/CustomButton";
import { useModal } from "@/shared/hooks/useModal";
import { useOrderTabsMethods } from "@/shared/hooks/useOrderTabsMethods";
import { useAppSelector } from "@/shared/hooks/useRedux";

const ChooseSubService = () => {
  const { open } = useModal();
  const { set } = useOrderTabsMethods();
  const subServices = useAppSelector((state) => state.appointments.sub_services);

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
        <SubServiceList sub_services={subServices} />
        <CustomButton
          onClick={() => set("date")}
          icon
          text="Выбрать дату и время"
          variant="green"
        />
      </div>
    </div>
  );
};

export default ChooseSubService;

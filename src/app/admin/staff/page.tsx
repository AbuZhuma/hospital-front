import CustomPage from "@/features/customPage/CustomPage";
import styles from "./styles.module.scss";
import StaffControll from "@/widgets/admin/staff/controller/StaffControll";
import StaffList from "@/widgets/admin/staff/staffList/StaffList";

const page = () => {
  return (
    <CustomPage noLink title="Список сотрудников">
      <div className={styles.container}>
        <StaffControll />
        <StaffList />
      </div>
    </CustomPage>
  );
};

export default page;

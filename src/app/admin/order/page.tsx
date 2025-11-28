"use client";
import { useAppSelector } from "@/shared/hooks/useRedux";

import styles from "./styles.module.scss";
import CustomPage from "@/features/customPage/CustomPage";
import OrderViewEdit from "@/widgets/admin/orders/orderViewEdit/OrderViewEdit";
import ListWrapper from "@/shared/ui/staticUi/listWrapper/ListWrapper";
import OrdersPageController from "@/widgets/admin/orders/controller/OrdersPageController";

const Page = () => {
  const { appointments, loading } = useAppSelector((state) => state.appointments);
  
  return (
    <CustomPage noLink title="Существующие записи">
      <OrdersPageController />
      <ListWrapper>
        {loading ? (
          <p className={styles.loading}>Загрузка...</p>
        ) : appointments && appointments.length > 0 ? (
          appointments.map((order, i) => <OrderViewEdit key={i} el={order} />)
        ) : (
          <p className={styles.empty}>Нет записей по выбранным фильтрам</p>
        )}
      </ListWrapper>
    </CustomPage>
  );
};

export default Page;

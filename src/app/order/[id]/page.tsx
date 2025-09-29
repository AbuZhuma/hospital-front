import CustomPage from "@/features/customPage/CustomPage";
import styles from "./styles.module.scss";
import OrderView from "@/widgets/order/orderView/OrderView";
import CustomButton from "@/shared/ui/dynamicUi/customButton/CustomButton";

const page = () => {
  const template = {
    name: "Апсамат кызы Аки",
    date: "2000",
    phone: "+996(500)500-500",
    orderTime: "2 май, среда, 14:00",
    choosedServices: [{ title: "КТ носовых пазух", time: "60 минут", price: "1200 сом" }],
    totalPrice: "2200 сом",
    adress: "Рыскулова 55  (09:00-18:00) "
  };
  return (
    <CustomPage title="Ваша запись">
      <div className={styles.container}>
        <OrderView {...template} />
        <div className={styles.bottom}>
          <CustomButton text="Отменить запись" variant="red_solid" icon={false} />
        </div>
      </div>
    </CustomPage>
  );
};

export default page;

import ChooseService from "@/widgets/client/order/chooseService/ChooseService";
import styles from "./page.module.css";
import { Metadata } from "next";
import CustomPage from "@/features/customPage/CustomPage";

export const metadata: Metadata = {
  title: "Название вашего приложения",
  description: "Описание вашего приложения"
};

export default function Home() {
  return (
    <CustomPage noLink title="Выберите вид услуги">
      <ChooseService />
    </CustomPage>
  );
}

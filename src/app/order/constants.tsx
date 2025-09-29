import ChooseService from "@/widgets/order/chooseService/ChooseService";
import ChooseSubService from "@/widgets/order/chooseSubService/ChooseSubService";
import { IOrderTabs } from "./types";
import ChooseDate from "@/widgets/order/chooseDate/ChooseDate";

export const OrderTabs: IOrderTabs = {
  service: <ChooseService />,
  subService: <ChooseSubService />,
  date: <ChooseDate />
};

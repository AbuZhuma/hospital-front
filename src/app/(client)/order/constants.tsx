import ChooseService from "@/widgets/client/order/chooseService/ChooseService";
import ChooseSubService from "@/widgets/client/order/chooseSubService/ChooseSubService";
import { IOrderTabs } from "./types";
import ChooseDate from "@/widgets/client/order/chooseDate/ChooseDate";

export const OrderTabs: IOrderTabs = {
  service: <ChooseService />,
  subService: <ChooseSubService />,
  date: <ChooseDate />
};

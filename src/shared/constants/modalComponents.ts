import Contraindication from "@/widgets/modal/contraindication/Contraindication";
import Login from "@/widgets/modal/login/Login";
import Register from "@/widgets/modal/register/Register";
import RestoreOrder from "@/widgets/modal/restoreOrder/RestoreOrder";
import SearchOrder from "@/widgets/modal/search/SearchOrder";

export const componentsMap: Record<string, React.ComponentType> = {
  contraindication: Contraindication,
  register: Register,
  retstoreOrder: RestoreOrder,
  login: Login,
  orderSearch: SearchOrder
};

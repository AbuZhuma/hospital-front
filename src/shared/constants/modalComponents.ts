import CreateStuff from '@/widgets/admin/modal/createStaff/CreateStuff';
import Contraindication from "@/widgets/client/modal/contraindication/Contraindication";
import Register from "@/widgets/client/modal/register/Register";
import RestoreOrder from "@/widgets/client/modal/restoreOrder/RestoreOrder";
import Login from "@/widgets/client/modal/login/Login";
import RescheduleAppointment from "@/widgets/admin/modal/rescheduleAppointment/RescheduleAppointment";
import EditPatient from "@/widgets/admin/modal/editPatient/EditPatient";
import { ModalPropsMap } from "@/services/types/modal";
import CreateDepartment from "@/widgets/admin/department/createDepartment/CreateDepartment";
import CreateSubDepartment from "@/widgets/admin/department/createSubDepartment/CreateSubDepartMent";

export const componentsMap: {
  [K in keyof ModalPropsMap]: React.ComponentType<ModalPropsMap[K]>;
} = {
  contraindication: Contraindication,
  register: Register,
  retstoreOrder: RestoreOrder,
  login: Login,
  rescheduleAppointment: RescheduleAppointment,
  createStaff: CreateStuff,
  editPatient: EditPatient,
  createDepartment: CreateDepartment,
  createSubDepartament: CreateSubDepartment,
  
};

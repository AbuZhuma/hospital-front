import { IEditPatient } from "@/widgets/admin/modal/editPatient/types";
import { IRescheduleAppointment } from "@/widgets/admin/modal/rescheduleAppointment/types";

export interface ModalState<K extends keyof ModalPropsMap = keyof ModalPropsMap> {
  isOpen: boolean;
  type: K | null;
  props?: ModalPropsMap[K];
}
export interface ModalPropsMap {
  contraindication: Record<string, never>;
  register: Record<string, never>;
  retstoreOrder: Record<string, never>;
  login: Record<string, never>;
  rescheduleAppointment: IRescheduleAppointment;
  createStaff: Record<string, never>;
  editPatient: IEditPatient;
  createDepartment: Record<string, never>;
  createSubDepartament: Record<string, never>;
}

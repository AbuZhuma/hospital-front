import { SubService } from "@/services/types/services";

export interface ISubSerivceForm {
  serviceId: number;
  subservice?: SubService;
  onClose: () => void;
}

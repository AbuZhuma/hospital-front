import { Service } from "@/services/types/services";

export interface IServiceForm {
  service?: Service;
  onClose: () => void;
}

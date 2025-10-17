import { SubService } from "@/services/types/services";

export interface IOneSubService {
  el: SubService;
  variant?: "add" | "delete";
  onClick: () => void;
  active: boolean;
}

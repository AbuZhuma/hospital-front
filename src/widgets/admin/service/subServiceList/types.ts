import { SubService } from "@/services/types/services";

export interface ISubServicesList {
  sub_services: SubService[] | null;
  variant?: "add" | "delete";
}

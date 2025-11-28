import { Patient } from "@/services/types/patients";

export interface IUserInfo {
  user: Patient;
  noLogout?: boolean
}

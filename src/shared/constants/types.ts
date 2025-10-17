import { IEditPatient } from "@/widgets/admin/modal/editPatient/types";
import { IRescheduleAppointment } from "@/widgets/admin/modal/rescheduleAppointment/types";
import { ReactNode } from "react";

export interface IPage {
  title: string;
  content: ReactNode;
}

export interface IPages {
  [key: string]: IPage;
}

export interface IOneServiceType {
  title: string;
  service_id: number;
}

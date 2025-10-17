import { Appointment } from "@/services/types/booking";
import { ChosenDateState } from "../../types";

export interface IDateTime {
  state: ChosenDateState;
  setState: React.Dispatch<React.SetStateAction<ChosenDateState>>;
}

import { ReactNode } from "react";
import { HistoryNode } from "../../../shared/helpers/order";

export interface OrderState {
  title: string;
  tab: string;
  history: HistoryNode | null;
}

export interface IOrderTabs {
  [key: string]: ReactNode;
}
export interface IHistoryNode {
  val: string;
  prev: IHistoryNode;
}

import { ReactNode } from "react";

export interface IPage {
  title: string;
  content: ReactNode;
}

export interface IPages {
  [key: string]: IPage;
}

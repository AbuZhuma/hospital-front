import { ReactNode } from "react";

export interface IPages {
  [key: string]: {
    title: string;
    content: ReactNode;
  };
}

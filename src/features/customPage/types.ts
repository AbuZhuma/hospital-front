import { ReactNode } from "react";

export interface ICustomPage {
  children: ReactNode;
  title?: string;
  backTitle?: string;
  onBack?: () => void;
  link?: string;
  noLink?: boolean;
}

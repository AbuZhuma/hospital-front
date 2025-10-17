export interface ICustomButton {
  variant?: "blue" | "white" | "green" | "red_solid";
  text: string;
  onClick?: () => void;
  icon?: boolean;
  paddings?: string;
}

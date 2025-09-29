export interface ICustomInput {
  placeHolder: string;
  value: string;
  setValue: (val: string) => void;
  label: string;
  type: "date" | "text" | "password" | "email";
}

export interface ICustomInput {
  placeHolder?: string;
  value: string;
  setValue: (val: string) => void;
  label?: string;
  type?: string;
  paddings?: string;
  width?: string;
  height?: string;
  textarea?: boolean;
  className?: string
}

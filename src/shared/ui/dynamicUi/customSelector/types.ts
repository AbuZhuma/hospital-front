export interface ICustomSelector {
  title: string;
  options: string[];
  onSelect?: (selectedOption: string) => void;
  statics?: boolean;
}

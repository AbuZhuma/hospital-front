export interface ICustomSelector {
  title: string;
  options: string[];
  onSelect?: (selectedOption: string) => void; 
  onMiltipleSelect?: (selectedOption: string[]) => void; 
  statics?: boolean;
  paddings?: string;
  width?: string;
  search?: boolean;
  icon?: boolean;
  multiple?: boolean;
}

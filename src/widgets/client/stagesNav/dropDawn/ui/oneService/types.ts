export interface IOneService {
  title: string;
  icon?: string;
  active: number;
  id: number;
  onClick: (id: string) => void;
}

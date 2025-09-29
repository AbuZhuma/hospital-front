export interface IOrderView {
  name: string;
  date: string;
  phone: string;
  orderTime: string;
  choosedServices: { title: string; time: string; price: string }[];
  totalPrice: string;
  adress: string;
}

export interface Service {
  service_id: number;
  name: string;
  subServices: SubService[];
}

export interface SubService {
  sub_id: number;
  name: string;
  duration: number;
  service_id: number;
  price: number;
}

export interface CreateServiceDto {
  name: string;
  subServices?: SubService[];
}

export interface UpdateServiceDto {
  name?: string;
}

export interface CreateSubServiceDto {
  name: string;
  duration: number;
  price: number;
}

export interface UpdateSubServiceDto {
  name?: string;
  duration?: number;
  price?: number;
}

export interface ServiceState {
  services: Service[] | null;
  loading: boolean;
  error: string | null;
}

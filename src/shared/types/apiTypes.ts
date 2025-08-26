import { AxiosRequestConfig } from "axios";

export interface AxiosBaseQueryArgs {
  url: string;
  method: AxiosRequestConfig["method"];
  data?: object;
}

export interface AxiosBaseQueryError {
  status?: number;
  data?: object;
}

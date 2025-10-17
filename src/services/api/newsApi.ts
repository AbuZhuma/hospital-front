import axiosInstance from "./axiosInstance";
import { News, CreateNewsDto, UpdateNewsDto } from "../types/news";

export const NewsApi = {
  getAll: () => axiosInstance.get<News[]>("/news"),
  create: (data: FormData) =>
    axiosInstance.post<News>("/news", data, {
      headers: { "Content-Type": "multipart/form-data" }
    }),
  update: (id: number, data: UpdateNewsDto) => axiosInstance.patch<News>(`/news/${id}`, data),
  delete: (id: number) => axiosInstance.delete<News>(`/news/${id}`),
  getId: (id: number) => axiosInstance.get<News>(`/news/${id}`)
};

import { createAsyncThunk } from "@reduxjs/toolkit";
import { NewsApi } from "@/services/api/newsApi";
import { News, CreateNewsDto, UpdateNewsDto } from "@/services/types/news";

export const getAllNews = createAsyncThunk<News[], void, { rejectValue: string }>(
  "news/getAll",
  async (_, { rejectWithValue }) => {
    try {
      const res = await NewsApi.getAll();
      console.log(res);

      return res.data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || "Ошибка при получении новостей");
    }
  }
);

export const getNewsById = createAsyncThunk<News, { id: number }, { rejectValue: string }>(
  "news/getId",
  async ({ id }, { rejectWithValue }) => {
    try {
      const res = await NewsApi.getId(id);
      return res.data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || "Ошибка при получении новостей");
    }
  }
);

export const createNews = createAsyncThunk<News, FormData, { rejectValue: string }>(
  "news/create",
  async (formData, { rejectWithValue }) => {
    try {
      const res = await NewsApi.create(formData);
      console.log(res);
      return res.data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || "Ошибка при создании новости");
    }
  }
);

export const updateNews = createAsyncThunk<
  News,
  { id: number; data: UpdateNewsDto },
  { rejectValue: string }
>("news/update", async ({ id, data }, { rejectWithValue }) => {
  try {
    const res = await NewsApi.update(id, data);
    return res.data;
  } catch (err: any) {
    return rejectWithValue(err.response?.data?.message || "Ошибка при обновлении новости");
  }
});

export const deleteNews = createAsyncThunk<News, number, { rejectValue: string }>(
  "news/delete",
  async (id, { rejectWithValue }) => {
    try {
      const res = await NewsApi.delete(id);
      return res.data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || "Ошибка при удалении новости");
    }
  }
);

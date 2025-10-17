import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { News, NewsState } from "@/services/types/news";
import { createNews, deleteNews, getAllNews, getNewsById, updateNews } from "./utils";

const initialState: NewsState = {
  news: null,
  selectedNews: null,
  loading: false,
  error: null
};

const newsSlice = createSlice({
  name: "news",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getAllNews.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAllNews.fulfilled, (state, action: PayloadAction<News[]>) => {
        state.loading = false;
        state.news = action.payload;
      })
      .addCase(getAllNews.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Ошибка при загрузке новостей";
      });

    builder
      .addCase(getNewsById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getNewsById.fulfilled, (state, action: PayloadAction<News>) => {
        state.loading = false;
        state.selectedNews = action.payload;
      })
      .addCase(getNewsById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Ошибка при загрузке новостей";
      });

    builder
      .addCase(createNews.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createNews.fulfilled, (state, action: PayloadAction<News>) => {
        state.loading = false;
        if (state.news) {
          state.news.push(action.payload);
        } else {
          state.news = [action.payload];
        }
      })
      .addCase(createNews.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Ошибка при создании новости";
      });

    builder
      .addCase(updateNews.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateNews.fulfilled, (state, action: PayloadAction<News>) => {
        state.loading = false;
        if (state.news) {
          const index = state.news.findIndex((n) => n.id === action.payload.id);
          if (index !== -1) state.news[index] = action.payload;
        }
      })
      .addCase(updateNews.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Ошибка при обновлении новости";
      });

    builder
      .addCase(deleteNews.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteNews.fulfilled, (state, action: PayloadAction<News>) => {
        state.loading = false;
        if (state.news) {
          state.news = state.news.filter((n) => n.id !== action.payload.id);
        }
      })
      .addCase(deleteNews.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Ошибка при удалении новости";
      });
  }
});

export default newsSlice.reducer;

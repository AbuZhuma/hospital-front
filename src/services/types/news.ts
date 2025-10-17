export interface News {
  id: number;
  title: string;
  text: string;
  createdAt: string;
  imageUrl: string;
}

export interface CreateNewsDto {
  title: string;
  text: string;
  imageUrl: string;
}

export interface UpdateNewsDto {
  title?: string;
  text?: string;
  imageUrl?: string;
}

export interface NewsState {
  news: News[] | null;
  selectedNews: News | null;
  loading: boolean;
  error: string | null;
}

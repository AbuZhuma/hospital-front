import { createApi, BaseQueryFn } from '@reduxjs/toolkit/query/react';
import axios, { AxiosError } from 'axios';
import { AxiosBaseQueryArgs, AxiosBaseQueryError } from '../types/apiTypes';

const axiosBaseQuery =
  ({ baseUrl }: { baseUrl?: string } = {}) =>
  async ({ url, method, data }: AxiosBaseQueryArgs) => {
    try {
      const result = await axios({ url: baseUrl + url, method, data });
      return { data: result.data };
    } catch (error) {
      const axiosError = error as AxiosError;
      return {
        error: {
          status: axiosError.response?.status,
          data: axiosError.response?.data,
        } as AxiosBaseQueryError,
      };
    }
  };

export const api = createApi({
  baseQuery: axiosBaseQuery({ baseUrl: 'https://api.example.com' }) as BaseQueryFn<
    AxiosBaseQueryArgs,
    unknown,
    AxiosBaseQueryError
  >,
  endpoints: () => ({}),
});

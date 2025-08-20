// src/api/astroApi.ts
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

// Replace with your actual API Key and Secret from AstroAPI.co
const API_KEY = 'YOUR_API_KEY';
const API_SECRET = 'YOUR_API_SECRET';
const base64Auth = btoa(`${API_KEY}:${API_SECRET}`);

export const astroApi = createApi({
  reducerPath: 'astroApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://api.astroapi.co/v1',
    prepareHeaders: (headers) => {
      headers.set('Authorization', `Basic ${base64Auth}`);
      headers.set('Content-Type', 'application/json');
      return headers;
    },
  }),
  endpoints: (builder) => ({
    getDailyHoroscope: builder.query({
      query: (sign: string) => `horoscope/daily/${sign}`,
    }),
  }),
});

export const { useGetDailyHoroscopeQuery } = astroApi;
import axios from 'axios';

/**
 * Client Axios per le chiamate dal browser verso le API REST interne
 * dell'app (app/api/**). Le chiamate al MarketProvider avvengono SEMPRE
 * lato server: il client non parla mai direttamente con una sorgente dati
 * esterna.
 */
export const apiClient = axios.create({
  baseURL: '/api',
  timeout: 15_000,
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error?.response?.data?.error?.message ?? 'Si è verificato un errore imprevisto.';
    return Promise.reject(new Error(message));
  }
);

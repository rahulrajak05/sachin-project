import axios from 'axios';
import { useEffect, useState } from 'react';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
  withCredentials: true,
});

export function useApiClient() {
  const [client, setClient] = useState(apiClient);

  useEffect(() => {
    const interceptor = apiClient.interceptors.request.use((config) => {
      const auth = localStorage.getItem('auth');
      if (auth) {
        const { accessToken } = JSON.parse(auth);
        config.headers.Authorization = `Bearer ${accessToken}`;
      }
      return config;
    });

    return () => {
      apiClient.interceptors.request.eject(interceptor);
    };
  }, []);

  return client;
}

import axios from "axios";
import type { AxiosRequestConfig } from "axios"
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export interface RequestConfig<T = any> extends AxiosRequestConfig<T> {
  withAuth?: boolean; // nếu true thì tự động gắn token
  // params?: Record<string, any>; // query string
}

export async function request<T = any>(
  url: string,
  config: RequestConfig = {}
): Promise<T> {
  const { withAuth, ...axiosConfig } = config;

  // nếu withAuth = true thì tự động gắn token
  if (withAuth) {
    const token = localStorage.getItem("token");
    if (token) {
      axiosConfig.headers = {
        ...(axiosConfig.headers || {}),
        Authorization: `Bearer ${token}`,
      };
    }
  }

  const res = await api.request<T>({
    url,
    ...axiosConfig,
  });

  return res.data;
}

import axios from "axios";
import type { AxiosRequestConfig } from "axios";
import { refreshAccessToken } from "@/lib/auth/refresh-tokens";
import { publicEnv } from "@/lib/env/public-env";
import type { ApiEnvelope } from "@/types/auth";
import { attachAccessToken } from "./request-interceptor";
import { createResponseErrorHandler } from "./response-interceptor";

const REQUEST_TIMEOUT_MS = 15_000;

export const http = axios.create({
  baseURL: publicEnv.NEXT_PUBLIC_GATEWAY_URL,
  timeout: REQUEST_TIMEOUT_MS,
  headers: { "Content-Type": "application/json" },
});

http.interceptors.request.use(attachAccessToken);
http.interceptors.response.use(
  (response) => response,
  createResponseErrorHandler({ retry: (config) => http(config), refreshTokens: refreshAccessToken }),
);

async function unwrap<T>(pending: Promise<{ data: ApiEnvelope<T> }>): Promise<T> {
  return (await pending).data.data;
}

export const api = {
  get: <T>(url: string, config?: AxiosRequestConfig) => unwrap<T>(http.get(url, config)),
  post: <T>(url: string, body?: unknown, config?: AxiosRequestConfig) => unwrap<T>(http.post(url, body, config)),
  put: <T>(url: string, body?: unknown, config?: AxiosRequestConfig) => unwrap<T>(http.put(url, body, config)),
  delete: <T>(url: string, config?: AxiosRequestConfig) => unwrap<T>(http.delete(url, config)),
};

import type { InternalAxiosRequestConfig } from "axios";
import { getAccessToken } from "@/lib/auth/token-storage";

export function attachAccessToken(config: InternalAxiosRequestConfig): InternalAxiosRequestConfig {
  const token = getAccessToken();
  if (token) config.headers.set("Authorization", `Bearer ${token}`);
  return config;
}

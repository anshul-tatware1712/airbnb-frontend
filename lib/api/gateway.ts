import "server-only";
import { serverEnv } from "@/lib/env/server-env";
import { request } from "./request";

export function gatewayRequest<T>(path: string, init?: RequestInit): Promise<T> {
  return request<T>(serverEnv.GATEWAY_URL, path, init);
}

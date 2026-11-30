import { publicEnv } from "@/lib/env/public-env";
import { request } from "./request";

export function gatewayRequest<T>(path: string, init?: RequestInit): Promise<T> {
  return request<T>(publicEnv.NEXT_PUBLIC_GATEWAY_URL, path, init);
}

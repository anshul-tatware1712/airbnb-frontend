import { ApiError } from "./api-error";

interface ResponseBody<T> {
  data?: T;
  message?: string;
  error?: string;
}

async function readBody<T>(response: Response): Promise<ResponseBody<T> | null> {
  return response.json().catch(() => null);
}

function errorMessage(body: ResponseBody<unknown> | null, fallback: string): string {
  return body?.message ?? body?.error ?? fallback;
}

export async function request<T>(baseUrl: string, path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(new URL(path, baseUrl), {
    ...init,
    headers: { "Content-Type": "application/json", ...init?.headers },
  });
  const body = await readBody<T>(response);

  if (!response.ok) {
    throw new ApiError(response.status, errorMessage(body, response.statusText));
  }
  return body?.data as T;
}

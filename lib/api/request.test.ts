import { afterEach, describe, expect, it, vi } from "vitest";
import { ApiError } from "./api-error";
import { request } from "./request";

const BASE_URL = "http://gateway.test";

function respondWith(status: number, body: unknown) {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(JSON.stringify(body), { status })));
}

afterEach(() => vi.unstubAllGlobals());

describe("request", () => {
  it("unwraps the data envelope", async () => {
    respondWith(200, { success: true, data: { id: 7 } });
    await expect(request(BASE_URL, "/hotel/api/v1/hotel/7")).resolves.toEqual({ id: 7 });
  });

  it("surfaces the Node service error message", async () => {
    respondWith(404, { status: "fail", message: "Hotel not found" });
    await expect(request(BASE_URL, "/hotel/api/v1/hotel/9")).rejects.toMatchObject({
      status: 404,
      message: "Hotel not found",
    });
  });

  it("surfaces the Go gateway error message", async () => {
    respondWith(401, { error: "unauthorized", status: 401 });
    const failure = request(BASE_URL, "/booking/api/v1/booking");
    await expect(failure).rejects.toBeInstanceOf(ApiError);
    await expect(failure).rejects.toThrow("unauthorized");
  });
});

import type { ApiResponse } from "@/lib/api/types";

export function unwrapApiResult<T>(data: unknown): T {
  if (
    data !== null &&
    typeof data === "object" &&
    "result" in data &&
    "code" in data
  ) {
    return (data as ApiResponse<T>).result;
  }
  return data as T;
}

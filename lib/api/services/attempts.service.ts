import { ApiClient } from "@/lib/api/client";
import type { ApiResponse } from "@/lib/api/types";
import { SubmitTestRequest, TestAttempt } from "@/lib/api/types";
import { unwrapApiResult } from "@/lib/api/unwrap";

export class AttemptsService {
  constructor(private readonly client: ApiClient) {}

  submit(payload: SubmitTestRequest) {
    return this.client.post<ApiResponse<TestAttempt>, SubmitTestRequest>(
      "/api/attempts/submit",
      payload,
    );
  }

  async getHistory(userId: string): Promise<TestAttempt[]> {
    const raw = await this.client.get<ApiResponse<TestAttempt[]> | TestAttempt[]>(
      `/api/attempts/history/${userId}`,
    );
    return unwrapApiResult<TestAttempt[]>(raw);
  }
}

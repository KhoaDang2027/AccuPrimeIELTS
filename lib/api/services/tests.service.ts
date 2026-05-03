import { ApiClient } from "@/lib/api/client";
import { ApiResponse, Test } from "@/lib/api/types";

export class TestsService {
  constructor(private readonly client: ApiClient) {}

  getAll() {
    return this.client.get<ApiResponse<Test[]>>("/api/tests");
  }

  getById(id: number) {
    return this.client.get<ApiResponse<Test>>(`/api/tests/${id}`);
  }

  add(payload: Test) {
    return this.client.post<ApiResponse<Test>, Test>("/api/tests", payload);
  }

  update(id: number, payload: Test) {
    return this.client.put<ApiResponse<Test>, Test>(`/api/tests/${id}`, payload);
  }

  remove(id: number) {
    return this.client.delete<ApiResponse<unknown>>(`/api/tests/${id}`);
  }
}
